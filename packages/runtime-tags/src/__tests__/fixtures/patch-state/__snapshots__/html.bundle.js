// template.marko
_shells({ a: "a !a0;E l Db%;<div><h1> </h1><button>Count <!></button></div>" });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let count = 0;
	_html(`<div><h1>${_text_mark($scope0_id, "a", input.title, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</h1><button>Count ${_text_mark($scope0_id, "c", count, 2)}</button>${_el_mark($scope0_id, "b")}</div>`);
	_script($scope0_id, "a0");
	_patch_let($scope0_id, "a1", count);
	_scope($scope0_id, { g: count });
}, 1);
