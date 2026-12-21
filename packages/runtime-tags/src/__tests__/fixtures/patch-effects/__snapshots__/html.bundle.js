// template.marko
_shells({ a: "a !a0;E l ;<div><h1> </h1><button>Click</button></div>" });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<div><h1>${_text_mark($scope0_id, "a", input.title, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</h1><button>Click</button>${_el_mark($scope0_id, "b")}</div>`);
	_script($scope0_id, "a0");
	_scope($scope0_id, {});
}, 1);
