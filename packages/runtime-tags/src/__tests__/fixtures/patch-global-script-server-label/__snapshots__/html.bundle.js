// tags/user-label.marko
const $template = "<p> </p>";
const $walks = " D l";
const $setup$1 = [[], ["b1"]];
_shells({ b: "b !b1; D ;<p> </p>" });
var user_label_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_show = _unfilled_if($scope0_reason, 0), $uf__input_show = _updates_from($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const name = $global().user;
	_html(`<p>${_text_mark($scope0_id, "b", input.show ? name : "hidden", 1, (2 | $uf__input_show) << 1, 0)}</p>${_el_mark($scope0_id, "a")}`);
	_fill_global_subscribe("b0", $scope0_id);
	_script($scope0_id, "b1");
	_filled_guard($scope0_reason, 0) && _unfilled_if((2 | $uf__input_show) << 1, 0) && _patch_write($scope0_id, "we", input.show, 1);
	_patch_render($scope0_id, "b2", "f", (2 | $uf__input_show) << 1, 0);
	_scope($scope0_id, {
		e: ($ui__input_show || _unfilled_if()) && input.show,
		f: $ui__input_show && name
	}) || $ui__input_show && _patch_write($scope0_id, "xf", name);
});

// template.marko
const $setup = [
	[],
	["a0"],
	["b>", $setup$1]
];
_shells({ a: [$setup, `;${((_w0) => ` b/${_w0}&%c`)($walks)};${((_w0) => `<button>toggle</button>${_w0}<!><!>`)($template)}`] });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let open = true;
	_html(`<button>toggle</button>${_el_mark($scope0_id, "a")}`);
	_set_scope_reason(_updates_from($scope0_reason, 0) << 1);
	const $childScope = _peek_scope_id($scope0_id, "b", 0);
	user_label_default({ show: input.show });
	_patch_child_end();
	_if(() => {
		{
			const $scope1_id = _scope_id();
			_set_scope_reason(2);
			const $childScope2 = _peek_scope_id($scope1_id, "a", 1);
			user_label_default({ show: open });
			_patch_child_end();
			_scope($scope1_id, { a: _existing_scope($childScope2) });
			return 0;
		}
	}, $scope0_id, "c", 1, 1, 0, 0, 1);
	_script($scope0_id, "a0");
	_patch_let($scope0_id, "a1", open);
	_scope($scope0_id, {
		g: open,
		b: _existing_scope($childScope)
	});
}, 1);
