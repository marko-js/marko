// template.marko
let ids = 0;
const createId = (name) => `${name}-${++ids}`;
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let name = "a";
	const id = createId(name);
	_html(`<button>Rename</button>${_el_mark($scope0_id, "#button/0")}<p>${_text_mark($scope0_id, "#text/1", name)}: ${_text_mark($scope0_id, "#text/2", new Set(["label", "field"].map((part) => name && id)).size, 2)} id</p>`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_scope($scope0_id, {}, "__tests__/template.marko", 0);
}, 1);
