// template.marko
let ids = 0;
const createId = (name) => `${name}-${++ids}`;
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let name = "a";
	const id = createId(name);
	_html(`<button>Rename</button>${_el_mark($scope0_id, "a")}<p>${_text_mark($scope0_id, "b", name)}: ${_text_mark($scope0_id, "c", new Set(["label", "field"].map((part) => id)).size, 2)} id</p>`);
	_script($scope0_id, "a0");
	_scope($scope0_id, {});
}, 1);
