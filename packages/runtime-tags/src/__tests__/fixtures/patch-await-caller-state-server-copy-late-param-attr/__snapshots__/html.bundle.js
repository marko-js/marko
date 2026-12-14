// tags/show-await.marko
const $template = "<!><!><!>";
const $setup$1 = [[["Pa", "b3"]]];
_shells({
	b3: "b3 Q=e; D l b b ;<p> </p> <!----><style></style>",
	b: [$setup$1, ";b%;<!><!><!>"]
});
var show_await_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_label = _write_guard($scope0_reason, 2), $cg__input_label = _client_guard($scope0_reason, 2), $wg__input_label__OR__input_color = _write_guard($scope0_reason, 0), $wg__input_promise = _write_guard($scope0_reason, 1), $wg__input_color = _write_guard($scope0_reason, 3), $cg__input_color = _client_guard($scope0_reason, 3);
	const $scope0_id = _scope_id();
	const $input_label__closures = /* @__PURE__ */ new Set();
	const $input_color__closures = /* @__PURE__ */ new Set();
	_await($scope0_id, "a", input.promise, (x) => {
		const $scope1_id = _scope_id();
		_html(`<p${_attr("title", input.label, $scope1_id, "a", $scope0_reason, 2)}${_attr_class(input.label, $scope1_id, "a", $scope0_reason, 2)}${_attr_style_items("", { color: input.color }, $scope1_id, "a", $scope0_reason, 3)}>${_text_mark($scope1_id, "b", x, $wg__input_promise, $scope0_reason, 1)}</p>${_el_mark($scope1_id, "a", $wg__input_label__OR__input_color)}${_html_mark($scope1_id, "c", "<i>" + input.label + "</i>", $wg__input_label, $scope0_reason, 2)}<!--${_escape_comment(input.label, $scope1_id, "md", $scope0_reason, 2) || " "}-->${_el_mark($scope1_id, "d", $wg__input_label)}${_style_html(`${_escape_style_value(input.color, $scope1_id, "e", "--M_b0", $scope0_reason, 3)};`)}${_el_mark($scope1_id, "e", $wg__input_color)}`);
		_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope1_id, "b1", $cg__input_label);
		_unfilled_if($scope0_reason, 3) && _patch_subscribe($scope1_id, "b2", $cg__input_color);
		_subscribe(_unfilled_if($scope0_reason, 3) && $input_color__closures, _subscribe(_unfilled_if($scope0_reason, 2) && $input_label__closures, _scope($scope1_id, {}), $cg__input_label && "b1", $wg__input_label__OR__input_color || $wg__input_promise || $wg__input_label || $wg__input_color), $cg__input_color && "b2", $wg__input_label__OR__input_color || $wg__input_promise || $wg__input_label || $wg__input_color);
		$wg__input_label__OR__input_color || $wg__input_promise || $wg__input_label || $wg__input_color || _resume_branch($scope1_id);
	}, 1, 0, 1, 0, $scope0_reason, 1);
	_scope($scope0_id, {
		g: _write_if($scope0_reason, 2) && _unfilled_if($scope0_reason, 2) && $input_label__closures,
		h: _write_if($scope0_reason, 3) && _unfilled_if($scope0_reason, 3) && $input_color__closures
	});
});

// template.marko
const $setup = [
	[],
	["a0"],
	["b>", $setup$1]
];
_shells({ a: [$setup, `;${((_w0) => ` b/${_w0}&b`)("b%c")};${((_w0) => `<button class=swap>swap</button>${_w0}<!>`)($template)}`] });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let p = input.promise;
	_html(`<button class=swap>swap</button>${_el_mark($scope0_id, "a")}`);
	_set_scope_reason(8 | (_updates_from($scope0_reason, 0) << 1 | _updates_from($scope0_reason, 2) << 5 | _updates_from($scope0_reason, 3) << 7));
	const $childScope = _peek_scope_id($scope0_id, "b", 0);
	show_await_default({
		promise: p,
		label: input.label,
		color: input.color
	});
	_patch_child_end();
	_script($scope0_id, "a0");
	_filled_guard($scope0_reason, 1) && _patch_let($scope0_id, "a1", p);
	_scope($scope0_id, { b: _existing_scope($childScope) });
}, 1);
