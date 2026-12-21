// template.marko
_shells({ a: "a !a0 a1 a2;D D l D ;<main><button> </button><div class=fixed> </div></main>" });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let count = 0;
	_html(`<main><button${_attrs_partial(input.attrs, { "on-click": 1 }, "a", $scope0_id, "button", 0, $scope0_reason, 0)}>${_text_mark($scope0_id, "b", count)}</button>${_el_mark($scope0_id, "a")}<div class=fixed${_attrs_partial(input.box, { class: 1 }, "c", $scope0_id, "div", 0, $scope0_reason, 1)}>${_text_mark($scope0_id, "d", input.label, _write_guard($scope0_reason, 2), $scope0_reason, 2)}</div>${_el_mark($scope0_id, "c")}</main>`);
	_script($scope0_id, "a0");
	_script($scope0_id, "a1");
	_script($scope0_id, "a2");
	_patch_let($scope0_id, "a3", count);
	_scope($scope0_id, { j: count });
}, 1);
