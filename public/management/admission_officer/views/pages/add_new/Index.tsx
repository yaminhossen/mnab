import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import setup from './config/setup';
import { RootState, useAppDispatch } from '../../../store';
import { store } from './config/store/async_actions/store';
import moment from 'moment/moment';
// import storeSlice from '../config/store';
import storeSlice from './config/store';
import { initialState } from './config/store/inital_state';
import { useSelector } from 'react-redux';
import { classes } from '../add_new/config/store/async_actions/classes';
import { branches } from './config/store/async_actions/branches';
import { sections } from './config/store/async_actions/sections';
import { shifts } from './config/store/async_actions/shifts';
import { preInfo } from './config/store/async_actions/pre_info';
import ImageUpload from './components/ImageUpload';
import { preInfoClassWise } from './config/store/async_actions/pre_info_class_wise';
import DropDown from './components/dropdown/DropDown';
export interface Props {}

const Index: React.FC<Props> = (props: Props) => {
    const dispatch = useAppDispatch();
    const [selectedClass, setSelectedClass] = useState('');
    const [totalDocument, setTotalDocument] = useState([1, 1, 1]);
    const [totalParent, setTotalParent] = useState([1, 1, 1]);
    const [totalContactNumber, setTotalContactNumber] = useState([1, 1, 1]);
    const [totalLanguage, setTotalLanguage] = useState([1, 1]);
    const [totalSkill, setTotalSkill] = useState([1, 1]);
    const [error, setError] = useState<string>('');
    const [isParent, setIsParent] = useState('no');
    const [isSame, setIsSame] = useState(0);
    const [isDepartment, setIsDepartment] = useState('');
    const [formData, setFormData] = useState({
        password: '',
        confirm_password: '',
    });
    const [phoneNumbers, setPhoneNumbers] = useState<{
        son: string;
        parents: string[];
    }>({
        son: '',
        parents: [],
    });

    const [errors, setErrors] = useState<{
        son: string;
        parents: string[];
    }>({
        son: '',
        parents: [],
    });

    const state: typeof initialState = useSelector(
        (state: RootState) => state[setup.module_name],
    );

    // const formRef = useRef<HTMLFormElement>(null);
    const [totalEducationalBackground, setTotalEducationalBackground] =
        useState([1, 1]);
    // let date22 = moment().format('YYYY-DD-MM');

    // Handle class selection
    const handleClassChange = async (
        e: React.ChangeEvent<HTMLSelectElement>,
    ) => {
        setSelectedClass(e.target.value);
        // await dispatch(preInfoClassWise({ class_id: e.target.value }) as any);
    };
    // Handle section selection
    const handleSectionChange = async (
        e: React.ChangeEvent<HTMLSelectElement>,
    ) => {
        await dispatch(preInfoClassWise({ sec_id: e.target.value }) as any);
    };

    // Filter sections based on selected class
    const filteredSections =
        state.sections?.filter(
            (section: { [key: string]: any }) =>
                section.branch_class_id === parseInt(selectedClass),
        ) || [];

    async function handle_submit(e) {
        e.preventDefault();
        console.log('this is clikck');
        let form = document.getElementById('main_form') as HTMLFormElement;
        if (!form) {
            return;
        }
        let response = await dispatch(store(new FormData(form)) as any);
        if (!Object.prototype.hasOwnProperty.call(response, 'error')) {
            // if (formRef.current) {
            //     formRef.current.reset(); // Reset the form fields
            // }
            form.reset();
        }
    }
    async function initdependancy() {
        await dispatch(storeSlice.actions.set_item({}));
        await dispatch(classes({}) as any);
        await dispatch(sections({}) as any);
        await dispatch(shifts({}) as any);
    }

    useEffect(() => {
        initdependancy();
    }, []);

    if (state.classes) {
        console.log('form frontend', state);
    }
    const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;

        setFormData((prevState) => ({
            ...prevState,
            [name]: value,
        }));

        // Validate the passwords when user types
        if (name === 'confirm_password' && value !== formData.password) {
            setError('Passwords do not match');
        } else {
            setError('');
        }
    };

    // console.log('moment', moment().format('YYYY-DD-MM'));
    let date = moment().format('YYYY-MM-DD');

    const startYear = '2025';
    const years = Array.from({ length: 31 }, (_, i) => Number(startYear) + i);

    // State for selected year
    const [selectedYear, setSelectedYear] = useState(
        sessionStorage.getItem('selectedYear') || startYear,
    );

    // Update session storage when year changes
    useEffect(() => {
        sessionStorage.setItem('selectedYear', selectedYear);
    }, [selectedYear]);

    // Handle year selection
    const handleYearChange = (event) => {
        setSelectedYear(event.target.value);
    };

    const [showPassword, setShowPassword] = useState(false);
    const [showParentPassword, setShowParentPassword] = useState(false);

    console.log('state item', state.item);
    console.log('state item id', state.item.id);

    return (
        <div className="admin_dashboard">
            <div className="content_body">
                <form
                    // ref={formRef}
                    id="main_form"
                    onSubmit={(e) => e.preventDefault()}
                    className="form_6002 mx-auto pt-3"
                >
                    <div className="student_form">
                        <div className="form-group form-vertical">
                            <label>
                                Which department are you applying for?
                            </label>
                            <div className="form_elements">
                                <select
                                    onChange={(e) =>
                                        setIsDepartment(e.target.value)
                                    }
                                    name="department"
                                    id=""
                                >
                                    <option value="">Select Department</option>
                                    <option value="Nurani">Nurani</option>
                                    <option value="Qitab">Qitab</option>
                                    <option value="Hifz">Hifz</option>
                                </select>
                            </div>
                        </div>
                        <div className="full_width">
                            <div className="form_section_heading">
                                <h2 className="">Admission Information</h2>
                            </div>
                            <div className="d-flex">
                                <div className="form-group form-vertical">
                                    <label>Class</label>
                                    <div className="form_elements">
                                        <select
                                            name="class"
                                            value={selectedClass}
                                            onChange={handleClassChange}
                                        >
                                            <option value="">
                                                Select a class
                                            </option>
                                            {state.classes?.length &&
                                                state.classes.map(
                                                    (i: {
                                                        [key: string]: any;
                                                    }) => (
                                                        <option
                                                            key={i.id}
                                                            value={i.id}
                                                        >
                                                            {i.name}
                                                        </option>
                                                    ),
                                                )}
                                        </select>
                                    </div>
                                </div>
                                <div className="form-group form-vertical">
                                    <label>Section</label>
                                    <div className="form_elements">
                                        <select
                                            name="section"
                                            disabled={!selectedClass}
                                            onChange={handleSectionChange}
                                        >
                                            <option value="">
                                                Select a section
                                            </option>
                                            {filteredSections.length > 0 &&
                                                filteredSections.map(
                                                    (i: {
                                                        [key: string]: any;
                                                    }) => (
                                                        <option
                                                            key={i.id}
                                                            value={i.id}
                                                        >
                                                            {i.title}
                                                        </option>
                                                    ),
                                                )}
                                        </select>
                                    </div>
                                </div>

                                <div className="form-group form-vertical custom_scroll">
                                    <label htmlFor="session">Session</label>
                                    <div className="form_elements custom_scroll">
                                        <select
                                            id="session"
                                            name="session"
                                            value={selectedYear}
                                            onChange={handleYearChange}
                                            className="form-control custom_scroll"
                                            style={{ paddingRight: '30px' }} // Ensures space for the native arrow
                                        >
                                            <option value="" disabled>
                                                Select a year
                                            </option>{' '}
                                            {/* Optional placeholder */}
                                            {years.map((year) => (
                                                <option key={year} value={year}>
                                                    {year}
                                                </option>
                                            ))}
                                        </select>
                                    </div>
                                </div>
                                <div className="form-group form-vertical">
                                    <label>Roll No</label>
                                    <div className="form_elements">
                                        <input
                                            type="number"
                                            placeholder="roll no"
                                            name="role_no"
                                            value={state.preInfo?.role_no}
                                        />
                                    </div>
                                </div>
                                <div className="form-group form-vertical">
                                    <label>Cadet Id</label>
                                    <div className="form_elements">
                                        <input
                                            type="number"
                                            placeholder="Cadet id"
                                            name="student_id"
                                            value={state.preInfo?.student_id}
                                        />
                                    </div>
                                </div>
                                <div className="form-group form-vertical">
                                    <label>Addmission date</label>
                                    <div className="form_elements">
                                        <input
                                            type="date"
                                            defaultValue={date}
                                            name="admission_date"
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="full_width">
                            <div className="form_section_heading">
                                <h2 className="">Basic Information</h2>
                            </div>
                            <div className="d-flex">
                                <div className="form-group form-vertical">
                                    <label>Name</label>
                                    <div className="form_elements">
                                        <input
                                            type="text"
                                            placeholder="name"
                                            name="name"
                                        />
                                    </div>
                                </div>
                                <div className="form-group form-vertical">
                                    <label>Father Name</label>
                                    <div className="form_elements">
                                        <input
                                            type="text"
                                            placeholder="father name"
                                            name="father_name"
                                        />
                                    </div>
                                </div>
                                <div className="form-group form-vertical">
                                    <label>English Birth Date</label>
                                    <div className="form_elements">
                                        <input
                                            type="date"
                                            placeholder="english birth date"
                                            name="english_birth_date"
                                        />
                                    </div>
                                </div>
                                <div className="form-group form-vertical">
                                    <label>Hizri Birth Date</label>
                                    <div className="form_elements">
                                        <input
                                            type="date"
                                            placeholder="hizri birth date"
                                            name="hizri_birth_date"
                                        />
                                    </div>
                                </div>
                                <div className="form-group form-vertical">
                                    <label>Age</label>
                                    <div className="form_elements">
                                        <input
                                            type="number"
                                            placeholder="age"
                                            name="age"
                                        />
                                    </div>
                                </div>
                                {(isDepartment === 'Qitab' ||
                                    isDepartment === 'Hifz') && (
                                    <div className="form-group form-vertical">
                                        <label>Bangla reading ability</label>
                                        <div className="form_elements">
                                            <input
                                                type="text"
                                                placeholder="Bangla reading ability"
                                                name="bangla_reading_ability"
                                            />
                                        </div>
                                    </div>
                                )}

                                {isDepartment === 'Nurani' && (
                                    <div className="form-group form-vertical">
                                        <label>
                                            How much of Bangla can be read?
                                        </label>
                                        <div className="form_elements">
                                            <select name="bangla_reading" id="">
                                                <option value="Recognizes letters">
                                                    Recognizes letters
                                                </option>
                                                <option value="Can read with spelling">
                                                    Can read with spelling
                                                </option>
                                                <option value="Can read without spelling">
                                                    Can read without spelling
                                                </option>
                                                <option value="Others">
                                                    Others
                                                </option>
                                            </select>
                                        </div>
                                    </div>
                                )}
                                {(isDepartment === 'Qitab' ||
                                    isDepartment === 'Hifz') && (
                                    <div className="form-group form-vertical">
                                        <label>Arabic reading ability?</label>
                                        <div className="form_elements">
                                            <select name="arabic_reading" id="">
                                                <option value="Nazira – Intermediate">
                                                    Nazira – Intermediate
                                                </option>
                                                <option value="Nazira – Fluent">
                                                    Nazira – Fluent
                                                </option>
                                                <option value="Completed Hifz">
                                                    Completed Hifz
                                                </option>
                                                <option value="Hifz running">
                                                    Hifz running
                                                </option>
                                            </select>
                                        </div>
                                    </div>
                                )}

                                {isDepartment === 'Nurani' && (
                                    <div className="form-group form-vertical">
                                        <label>Level of Arabic Reading</label>
                                        <div className="form_elements">
                                            <select name="arabic_reading" id="">
                                                <option value="Recognizes letters">
                                                    Recognizes letters
                                                </option>
                                                <option value="Reads Qaida">
                                                    Reads Qaida
                                                </option>
                                                <option value="Reads Nazira">
                                                    Reads Nazira
                                                </option>
                                                <option value="Others">
                                                    Others
                                                </option>
                                            </select>
                                        </div>
                                    </div>
                                )}
                                {(isDepartment === 'Qitab' ||
                                    isDepartment === 'Hifz') && (
                                    <div className="form-group form-vertical">
                                        <label>
                                            Have you studied in any other
                                            department elsewhere?
                                        </label>
                                        <div className="form_elements">
                                            <select
                                                name="other_department"
                                                id=""
                                            >
                                                <option value="Yes">Yes</option>
                                                <option value="No">No</option>
                                            </select>
                                        </div>
                                    </div>
                                )}

                                {(isDepartment === 'Qitab' ||
                                    isDepartment === 'Hifz') && (
                                    <div className="form-group form-vertical">
                                        <label>
                                            Is Arabic handwriting fluent?
                                        </label>
                                        <div className="form_elements">
                                            <select
                                                name="arabic_handwriting"
                                                id=""
                                            >
                                                <option value="Yes">Yes</option>
                                                <option value="No">No</option>
                                            </select>
                                        </div>
                                    </div>
                                )}
                                <div className="form-group form-vertical">
                                    <label>
                                        Details of their education so far (Where
                                        have they studied before? What have they
                                        studied?)
                                    </label>
                                    <div className="form_elements">
                                        <textarea
                                            placeholder="Details of education"
                                            name="education_details"
                                        />
                                    </div>
                                </div>
                                <div className="form-group form-vertical">
                                    <label>Image</label>
                                    <div className="form_elements">
                                        <ImageUpload name={'image'} />
                                    </div>
                                </div>
                            </div>
                        </div>
                        {/* <div className="full_width">
                            <div className="form_section_heading">
                                <h2 className="">Admission Information</h2>
                            </div>
                            <div className="d-flex">
                                <div className="form-group form-vertical">
                                    <label>Roll No</label>
                                    <div className="form_elements">
                                        <input
                                            type="number"
                                            placeholder="roll no"
                                            name="role_no"
                                            value={state.preInfo?.role_no}
                                        />
                                    </div>
                                </div>
                            </div>
                        </div> */}
                        <div className="full_width">
                            <div className="form_section_heading">
                                <h4>Guardian Information</h4>
                            </div>
                            <div className="d-flex">
                                <div className="form-group form-vertical">
                                    <label>Parents name</label>
                                    <div className="form_elements">
                                        <input
                                            type="text"
                                            placeholder="Parents name"
                                            name="parents_name"
                                        />
                                    </div>
                                </div>
                                <div className="form-group form-vertical">
                                    <label>Relationship with the student</label>
                                    <div className="form_elements">
                                        <select name="relationship" id="">
                                            <option value="Father">
                                                Father
                                            </option>
                                            <option value="Mother">
                                                Mother
                                            </option>
                                        </select>
                                    </div>
                                </div>
                                <div className="form-group form-vertical">
                                    <label>
                                        Educational Qualification of the
                                        Parent/Guardian
                                    </label>
                                    <div className="form_elements">
                                        <input
                                            type="text"
                                            placeholder="Educational Qualification"
                                            name="educational_qualification"
                                        />
                                    </div>
                                </div>
                                <div className="form-group form-vertical">
                                    <label>
                                        Occupation and Workplace Details of the
                                        Parent/Guardian
                                    </label>
                                    <div className="form_elements">
                                        <textarea
                                            placeholder="Occupation and Workplace Details"
                                            name="occupation_and_workplace"
                                        />
                                    </div>
                                </div>
                                <div className="form-group form-vertical">
                                    <label>Number of Children</label>
                                    <div className="form_elements">
                                        <input
                                            type="number"
                                            placeholder="Number of Children"
                                            name="number_of_children"
                                        />
                                    </div>
                                </div>
                                <div className="form-group form-vertical">
                                    <label>Contact Number 1 (Optional)</label>
                                    <div className="form_elements">
                                        <input
                                            type="number"
                                            placeholder="contact number"
                                            name="contact_number_1"
                                        />
                                    </div>
                                </div>
                                <div className="form-group form-vertical">
                                    <label>Contact Number 2 (Optional)</label>
                                    <div className="form_elements">
                                        <input
                                            type="number"
                                            placeholder="contact number"
                                            name="contact_number_2"
                                        />
                                    </div>
                                </div>
                                <div className="form-group form-vertical">
                                    <label>Contact Number 3</label>
                                    <div className="form_elements">
                                        <input
                                            type="number"
                                            placeholder="contact number"
                                            name="contact_number_3"
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="full_width">
                            <div className="form_section_heading">
                                <h2 className="">Permanent Address</h2>
                            </div>
                            <div className="d-flex">
                                <div className="form-group form-vertical">
                                    <label>
                                        House and Street (Name/Number)
                                    </label>
                                    <div className="form_elements">
                                        <input
                                            type="text"
                                            placeholder="House and Street"
                                            name="house_and_street"
                                        />
                                    </div>
                                </div>
                                <div className="form-group form-vertical">
                                    <label>Village/Neighborhood</label>
                                    <div className="form_elements">
                                        <input
                                            type="text"
                                            placeholder="Village/Neighborhood"
                                            name="village_neighborhood"
                                        />
                                    </div>
                                </div>
                                <div className="form-group form-vertical">
                                    <label>Post Office</label>
                                    <div className="form_elements">
                                        <input
                                            type="text"
                                            placeholder="Post Office"
                                            name="post_office"
                                        />
                                    </div>
                                </div>
                                <div className="form-group form-vertical">
                                    <label>Division</label>
                                    <div className="form_elements">
                                        <input
                                            type="text"
                                            placeholder="Division"
                                            name="division"
                                        />
                                    </div>
                                </div>
                                <div className="form-group form-vertical">
                                    <label>District</label>
                                    <div className="form_elements">
                                        <input
                                            type="text"
                                            placeholder="District"
                                            name="district"
                                        />
                                    </div>
                                </div>
                                <div className="form-group form-vertical">
                                    <label>Sub-district / Police Station</label>
                                    <div className="form_elements">
                                        <input
                                            type="text"
                                            placeholder="Sub-district / Police Station"
                                            name="sub_district"
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="d-flex">
                            <div className="form-group form-vertical">
                                {/* <label> */}
                                <input
                                    type="checkbox"
                                    onChange={(e) =>
                                        setIsSame(e.target.checked ? 1 : 0)
                                    }
                                    name=""
                                    id=""
                                />
                                Are the Permanent and Temporary Addresses the
                                same?
                                {/* </label> */}
                            </div>
                        </div>
                        {isSame === 0 && (
                            <div className="full_width">
                                <div className="form_section_heading">
                                    <h2 className="">
                                        Permanent or Temporary Address
                                    </h2>
                                </div>
                                <div className="d-flex">
                                    <div className="form-group form-vertical">
                                        <label>
                                            House and Street (Name/Number)
                                        </label>
                                        <div className="form_elements">
                                            <input
                                                type="text"
                                                placeholder="House and Street"
                                                name="house_and_street"
                                            />
                                        </div>
                                    </div>
                                    <div className="form-group form-vertical">
                                        <label>Village/Neighborhood</label>
                                        <div className="form_elements">
                                            <input
                                                type="text"
                                                placeholder="Village/Neighborhood"
                                                name="village_neighborhood"
                                            />
                                        </div>
                                    </div>
                                    <div className="form-group form-vertical">
                                        <label>Post Office</label>
                                        <div className="form_elements">
                                            <input
                                                type="text"
                                                placeholder="Post Office"
                                                name="post_office"
                                            />
                                        </div>
                                    </div>
                                    <div className="form-group form-vertical">
                                        <label>Division</label>
                                        <div className="form_elements">
                                            <input
                                                type="text"
                                                placeholder="Division"
                                                name="division"
                                            />
                                        </div>
                                    </div>
                                    <div className="form-group form-vertical">
                                        <label>District</label>
                                        <div className="form_elements">
                                            <input
                                                type="text"
                                                placeholder="District"
                                                name="district"
                                            />
                                        </div>
                                    </div>
                                    <div className="form-group form-vertical">
                                        <label>
                                            Sub-district / Police Station
                                        </label>
                                        <div className="form_elements">
                                            <input
                                                type="text"
                                                placeholder="Sub-district / Police Station"
                                                name="sub_district"
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                    <div className="form-group student_submit form-horizontal">
                        {/* <label></label> */}
                        <div className="form_elementss">
                            <button
                                onClick={handle_submit}
                                type="button"
                                className="btn btn-sm  btn-outline-info"
                            >
                                submit
                            </button>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Index;
