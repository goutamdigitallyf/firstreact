function ToDo() {
    function callFun()
    {
        alert('Called function');
    }
    return(
        <div>
            <img src="https://fastly.picsum.photos/id/237/200/300.jpg?hmac=TmmQSbShHz9CdQm0NkEjx1Dyh_Y984R9LpNrpvH2D_U" alt="" />
            <ul>
                <li>You may combine any of the options above.</li>
                <li>For example, to get a specific image that is grayscale and blurred.</li>
            </ul>
            <button onClick={callFun}>Click Me</button>
        </div>
    );
}
export default ToDo