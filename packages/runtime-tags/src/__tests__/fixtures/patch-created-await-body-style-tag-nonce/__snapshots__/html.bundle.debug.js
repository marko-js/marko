// tags/v:holder.marko.css
var v_holder_marko_default = "\n      .zAwait { color: var(--M_packages-1bruntime-19tags-1bsrc-1b__tests__-1bfixtures-1bpatch-19created-19await-19body-19style-19tag-19nonce-1btags-1bholder-1amarko_0); }\n    ";

// tags/holder.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $setup$1 = [[]];
_shells({
	"__tests__/tags/holder.marko_2*content": "__tests__/tags/holder.marko_2*content PatchStyleShell:=#style/0; bD ;<style></style><p class=zAwait> </p>",
	"__tests__/tags/holder.marko": "__tests__/tags/holder.marko;b%;<!><!><!>",
	"__tests__/tags/holder.marko_1*shell": [[[["PatchAwaitBody:#text/0", "__tests__/tags/holder.marko_2*content"]]], ";b%;<!><!><!>"]
});
var holder_default = _template("__tests__/tags/holder.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_tint = _client_guard($scope0_reason, 4), $wg__input_promise = _write_guard($scope0_reason, 3), $wg__input_tint = _write_guard($scope0_reason, 4), $ui__input_show = _unfilled_if($scope0_reason, 2), $ui__input_tint = _unfilled_if($scope0_reason, 4), $wi__input_show = _write_if($scope0_reason, 2), $fg__input_promise = _filled_guard($scope0_reason, 3), $cg__input_show = _client_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	let $input_tint__closures;
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			$input_tint__closures ||= new Set();
			_await($scope1_id, "#text/0", input.promise, (value) => {
				const $scope2_id = _scope_id();
				_html(`${_style_html(`${_escape_style_value(input.tint, $scope2_id, "#style/0", "--M_packages-1bruntime-19tags-1bsrc-1b__tests__-1bfixtures-1bpatch-19created-19await-19body-19style-19tag-19nonce-1btags-1bholder-1amarko_0", $scope0_reason, 4)};`)}${_el_mark($scope2_id, "#style/0", $wg__input_tint)}<p class=zAwait>${_text_mark($scope2_id, "#text/1", value, $wg__input_promise, $scope0_reason, 3)}</p>`);
				_unfilled_if($scope0_reason, 4) && _patch_subscribe($scope2_id, "__tests__/tags/holder.marko_2_input_tint#0:5/subscribe", $cg__input_tint);
				_subscribe(_unfilled_if($scope0_reason, 4) && $input_tint__closures, _scope($scope2_id, {}, "__tests__/tags/holder.marko", "2:4"), $cg__input_tint && "__tests__/tags/holder.marko_2_input_tint#0:5/subscribe", $wg__input_promise || $wg__input_tint);
				$wg__input_promise || $wg__input_tint || _resume_branch($scope2_id);
			}, 1, 0, 0, 0, $scope0_reason, 3);
			_client_guard($scope0_reason, 3) && _patch_render($scope1_id, "__tests__/tags/holder.marko_1_input_promise#0:4/setup");
			_write_if($scope0_reason, 1) && _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/tags/holder.marko", "1:2");
			return 0;
		}
	}, $scope0_id, "#text/0", 1, _write_guard($scope0_reason, 2), 1, 0, 0, ["__tests__/tags/holder.marko_1*shell"], $scope0_reason, 2);
	$fg__input_promise && $cg__input_show && _patch_render($scope0_id, "__tests__/tags/holder.marko_1_input_promise#0:4/setup", "input_promise");
	_scope($scope0_id, {
		input_promise: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 3)) && input.promise,
		input_tint: $wi__input_show && ($ui__input_show || $ui__input_tint) && input.tint,
		"ClosureScopes:input_tint/7": _write_if($scope0_reason, 4) && ($ui__input_tint || $ui__input_show) && $input_tint__closures
	}, "__tests__/tags/holder.marko", 0, {
		input_promise: ["input.promise"],
		input_tint: ["input.tint"]
	}) || ($fg__input_promise && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_promise", input.promise, !_server_guard($scope0_reason, 3)), _filled_guard($scope0_reason, 4) && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_tint", input.tint, !_server_guard($scope0_reason, 4)) && $cg__input_show && _patch_subscribers($scope0_id, "__tests__/tags/holder.marko_0_input_tint#5/subscribers", "input_tint"));
});

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c");
const $setup = [
	[],
	[],
	["#childScope/0>", $setup$1]
];
_shells({ "__tests__/template.marko": [$setup, `;${((_w0) => `b/${_w0}&b`)("b%c")};${((_w0) => `<!>${_w0}<!>`)($template$1)}`] });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_set_scope_reason(_updates_from($scope0_reason, 0) << 1 | _updates_from($scope0_reason, 1) << 3 | _updates_from($scope0_reason, 2) << 5 | _updates_from($scope0_reason, 3) << 7 | _updates_from($scope0_reason, 4) << 9);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	holder_default({
		show: input.show,
		promise: input.promise,
		tint: input.tint
	});
	_patch_child_end();
	_scope($scope0_id, { "#childScope/0": _existing_scope($childScope) }, "__tests__/template.marko", 0);
}, 1);
