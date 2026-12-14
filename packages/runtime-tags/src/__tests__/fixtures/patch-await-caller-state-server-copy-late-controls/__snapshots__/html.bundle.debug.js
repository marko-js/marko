// tags/show-await.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $setup$1 = [[["PatchAwaitBody:#text/0", "__tests__/tags/show-await.marko_1*content"]]];
_shells({
	"__tests__/tags/show-await.marko_1*content": "__tests__/tags/show-await.marko_1*content; b b b Db D mD ;<input class=v><input type=checkbox class=c><textarea></textarea><select><option value=L>L</option><option> </option></select><p> </p>",
	"__tests__/tags/show-await.marko": [$setup$1, ";b%;<!><!><!>"]
});
var show_await_default = _template("__tests__/tags/show-await.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_label = _write_guard($scope0_reason, 2), $cg__input_label = _client_guard($scope0_reason, 2), $wg__input_promise = _write_guard($scope0_reason, 1), $wg__input_on = _write_guard($scope0_reason, 3), $cg__input_on = _client_guard($scope0_reason, 3);
	const $scope0_id = _scope_id();
	const $input_label__closures = new Set();
	const $input_on__closures = new Set();
	_await($scope0_id, "#text/0", input.promise, (x) => {
		const $scope1_id = _scope_id();
		_html(`<input${_attr_input_value($scope1_id, "#input/0", input.label, 0, 1, $scope0_reason, 2)} class=v>${_el_mark($scope1_id, "#input/0", $wg__input_label)}<input${_attr_input_checked($scope1_id, "#input/1", input.on, 0, 1, $scope0_reason, 3)} type=checkbox class=c>${_el_mark($scope1_id, "#input/1", $wg__input_on)}<textarea>${_attr_textarea_value($scope1_id, "#textarea/2", input.label, 0, 1, $scope0_reason, 2)}</textarea>${_el_mark($scope1_id, "#textarea/2", $wg__input_label)}`);
		_attr_select_value($scope1_id, "#select/3", input.label, 0, () => {
			_html(`<select><option${_attr_option_value("L")}>L</option><option${_attr_option_value(input.label, $scope1_id, "#option/4", $scope0_reason, 2)}>${_text_mark($scope1_id, "#text/5", input.label, $wg__input_label, $scope0_reason, 2)}</option>${_el_mark($scope1_id, "#option/4", $wg__input_label)}</select>`);
		}, 1, $scope0_reason, 2);
		_html(`${_el_mark($scope1_id, "#select/3", $wg__input_label)}<p>${_text_mark($scope1_id, "#text/6", x, $wg__input_promise, $scope0_reason, 1)}</p>`);
		_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope1_id, "__tests__/tags/show-await.marko_1_input_label#0:4/subscribe", $cg__input_label);
		_unfilled_if($scope0_reason, 3) && _patch_subscribe($scope1_id, "__tests__/tags/show-await.marko_1_input_on#0:5/subscribe", $cg__input_on);
		_subscribe(_unfilled_if($scope0_reason, 3) && $input_on__closures, _subscribe(_unfilled_if($scope0_reason, 2) && $input_label__closures, _scope($scope1_id, {}, "__tests__/tags/show-await.marko", "1:2"), $cg__input_label && "__tests__/tags/show-await.marko_1_input_label#0:4/subscribe", $wg__input_promise || $wg__input_label || $wg__input_on), $cg__input_on && "__tests__/tags/show-await.marko_1_input_on#0:5/subscribe", $wg__input_promise || $wg__input_label || $wg__input_on);
		$wg__input_promise || $wg__input_label || $wg__input_on || _resume_branch($scope1_id);
	}, 1, 0, 1, 0, $scope0_reason, 1);
	_scope($scope0_id, {
		"ClosureScopes:input_label/6": _write_if($scope0_reason, 2) && _unfilled_if($scope0_reason, 2) && $input_label__closures,
		"ClosureScopes:input_on/7": _write_if($scope0_reason, 3) && _unfilled_if($scope0_reason, 3) && $input_on__closures
	}, "__tests__/tags/show-await.marko", 0);
});

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<button class=swap>swap</button>${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => ` b/${_w0}&b`)("b%c");
const $setup = [
	[],
	["__tests__/template.marko_0"],
	["#childScope/1>", $setup$1]
];
_shells({ "__tests__/template.marko": [$setup, `;${((_w0) => ` b/${_w0}&b`)("b%c")};${((_w0) => `<button class=swap>swap</button>${_w0}<!>`)($template$1)}`] });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let p = input.promise;
	_html(`<button class=swap>swap</button>${_el_mark($scope0_id, "#button/0")}`);
	_set_scope_reason(8 | (_updates_from($scope0_reason, 0) << 1 | _updates_from($scope0_reason, 2) << 5 | _updates_from($scope0_reason, 3) << 7));
	const $childScope = _peek_scope_id($scope0_id, "#childScope/1", 0);
	show_await_default({
		promise: p,
		label: input.label,
		on: input.on
	});
	_patch_child_end();
	_script($scope0_id, "__tests__/template.marko_0");
	_filled_guard($scope0_reason, 1) && _patch_let($scope0_id, "__tests__/template.marko_0_p#7/fill", p);
	_scope($scope0_id, { "#childScope/1": _existing_scope($childScope) }, "__tests__/template.marko", 0);
}, 1);
