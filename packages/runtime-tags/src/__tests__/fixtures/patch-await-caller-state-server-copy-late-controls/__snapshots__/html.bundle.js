// tags/show-await.marko
const $template = "<!><!><!>";
const $setup$1 = [[["Pa", "b2"]]];
_shells({
	b2: "b2; b b b Db D mD ;<input class=v><input type=checkbox class=c><textarea></textarea><select><option value=L>L</option><option> </option></select><p> </p>",
	b: [$setup$1, ";b%;<!><!><!>"]
});
var show_await_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_label = _write_guard($scope0_reason, 2), $cg__input_label = _client_guard($scope0_reason, 2), $wg__input_promise = _write_guard($scope0_reason, 1), $wg__input_on = _write_guard($scope0_reason, 3), $cg__input_on = _client_guard($scope0_reason, 3);
	const $scope0_id = _scope_id();
	const $input_label__closures = /* @__PURE__ */ new Set();
	const $input_on__closures = /* @__PURE__ */ new Set();
	_await($scope0_id, "a", input.promise, (x) => {
		const $scope1_id = _scope_id();
		_html(`<input${_attr_input_value($scope1_id, "a", input.label, 0, 1, $scope0_reason, 2)} class=v>${_el_mark($scope1_id, "a", $wg__input_label)}<input${_attr_input_checked($scope1_id, "b", input.on, 0, 1, $scope0_reason, 3)} type=checkbox class=c>${_el_mark($scope1_id, "b", $wg__input_on)}<textarea>${_attr_textarea_value($scope1_id, "c", input.label, 0, 1, $scope0_reason, 2)}</textarea>${_el_mark($scope1_id, "c", $wg__input_label)}`);
		_attr_select_value($scope1_id, "d", input.label, 0, () => {
			_html(`<select><option${_attr_option_value("L")}>L</option><option${_attr_option_value(input.label, $scope1_id, "e", $scope0_reason, 2)}>${_text_mark($scope1_id, "f", input.label, $wg__input_label, $scope0_reason, 2)}</option>${_el_mark($scope1_id, "e", $wg__input_label)}</select>`);
		}, 1, $scope0_reason, 2);
		_html(`${_el_mark($scope1_id, "d", $wg__input_label)}<p>${_text_mark($scope1_id, "g", x, $wg__input_promise, $scope0_reason, 1)}</p>`);
		_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope1_id, "b0", $cg__input_label);
		_unfilled_if($scope0_reason, 3) && _patch_subscribe($scope1_id, "b1", $cg__input_on);
		_subscribe(_unfilled_if($scope0_reason, 3) && $input_on__closures, _subscribe(_unfilled_if($scope0_reason, 2) && $input_label__closures, _scope($scope1_id, {}), $cg__input_label && "b0", $wg__input_promise || $wg__input_label || $wg__input_on), $cg__input_on && "b1", $wg__input_promise || $wg__input_label || $wg__input_on);
		$wg__input_promise || $wg__input_label || $wg__input_on || _resume_branch($scope1_id);
	}, 1, 0, 1, 0, $scope0_reason, 1);
	_scope($scope0_id, {
		g: _write_if($scope0_reason, 2) && _unfilled_if($scope0_reason, 2) && $input_label__closures,
		h: _write_if($scope0_reason, 3) && _unfilled_if($scope0_reason, 3) && $input_on__closures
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
		on: input.on
	});
	_patch_child_end();
	_script($scope0_id, "a0");
	_filled_guard($scope0_reason, 1) && _patch_let($scope0_id, "a1", p);
	_scope($scope0_id, { b: _existing_scope($childScope) });
}, 1);
