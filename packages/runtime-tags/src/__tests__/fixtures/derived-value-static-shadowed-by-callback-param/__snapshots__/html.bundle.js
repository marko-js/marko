// template.marko
const sizes = {
	s: "Small",
	l: "Large"
};
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const label = sizes["s"];
	_html(`<button>Grow</button>${_el_mark($scope0_id, "a")}<p>${_text_mark($scope0_id, "b", ["Small", "Large"].map((sizes) => sizes === label ? `[${sizes}]` : sizes).join(" "))}</p>`);
	_script($scope0_id, "a0");
	_scope($scope0_id, {});
}, 1);
