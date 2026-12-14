// tags/my-tag.marko
const $template$1 = "<button class=inc> </button><em> </em>";
const $walks = " D lD l";
const $setup$2 = [[], ["b1"]];
_shells({ b: "b !b1; D lD ;<button class=inc> </button><em> </em>" });
var my_tag_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_v = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let n = 0;
	_html(`<button class=inc>${_text_mark($scope0_id, "b", n)}</button>${_el_mark($scope0_id, "a")}<em>${_text_mark($scope0_id, "c", input.v, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</em>`);
	_script($scope0_id, "b1");
	_script($scope0_id, "b0", 1, 0, $fg__input_v && "f", !_client_guard($scope0_reason, 0) && "b2");
	_patch_let($scope0_id, "b3", n);
	_scope($scope0_id, {
		f: input.v,
		g: n
	}) || $fg__input_v && _patch_write($scope0_id, "xf", input.v, !_server_guard($scope0_reason, 0));
});

// tags/panel.marko
const $template = "<!><!><!>";
const $setup$1 = [[]];
_shells({
	c: "c;b%;<!><!><!>",
	c1: [[
		[],
		[],
		["a>", $setup$2]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks)};${$template$1}`],
	c2: "c2,<p>ok</p>"
});
var panel_default = _template("c", (input) => {
	const $scope0_reason = _scope_reason(), $wi__input_error = _write_if($scope0_reason, 0), $ui__input_error = _unfilled_if($scope0_reason, 0), $fg__input_label = _filled_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	_if(() => {
		if (input.error) {
			const $scope1_id = _scope_id();
			_set_scope_reason(_updates_from($scope0_reason, 1) << 1);
			const $childScope = _peek_scope_id($scope1_id, "a", 0);
			my_tag_default({ v: input.label });
			_patch_child_end();
			_client_guard($scope0_reason, 1) && _patch_render($scope1_id, "c0");
			_scope($scope1_id, {
				_: _write_if($scope0_reason, 1) && _scope_with_id($scope0_id),
				a: _existing_scope($childScope)
			});
			return 0;
		} else {
			const $scope2_id = _scope_id();
			_html("<p>ok</p>");
			$wi__input_error && _scope($scope2_id, {});
			return 1;
		}
	}, $scope0_id, "a", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["c1", "c2"], $scope0_reason, 0);
	$fg__input_label && _client_guard($scope0_reason, 0) && _patch_render($scope0_id, "c0", "e");
	_scope($scope0_id, { e: $wi__input_error && ($ui__input_error || _unfilled_if($scope0_reason, 1)) && input.label }) || $fg__input_label && $ui__input_error && _patch_write($scope0_id, "xe", input.label, !_server_guard($scope0_reason, 1));
});

// template.marko
const $setup = [
	[],
	["a0"],
	["b>", $setup$1]
];
_shells({ a: [$setup, `;${((_w0) => ` b/${_w0}&b`)("b%c")};${((_w0) => `<button class=rename>rename</button>${_w0}<!>`)($template)}`] });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let label = "label";
	_html(`<button class=rename>rename</button>${_el_mark($scope0_id, "a")}`);
	_set_scope_reason(8 | _updates_from($scope0_reason, 0) << 1);
	const $childScope = _peek_scope_id($scope0_id, "b", 0);
	panel_default({
		label,
		error: input.error
	});
	_patch_child_end();
	_script($scope0_id, "a0");
	_patch_let($scope0_id, "a1", label);
	_scope($scope0_id, {
		f: label,
		b: _existing_scope($childScope)
	});
}, 1);
