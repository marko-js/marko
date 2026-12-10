// template.marko
_shells({ a: "a !a0;E l ;<main><em> </em><button>set</button></main>" });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let x = input.foo;
	_html(`<main><em>${_text_mark($scope0_id, "a", 0, 1, 0, 0)}</em><button>set</button>${_el_mark($scope0_id, "b")}</main>`);
	_script($scope0_id, "a0");
	_filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "wg", x?.length, 1);
	_scope($scope0_id, { g: x?.length });
}, 1);
