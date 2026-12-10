// tags/v:holder.marko.css
var v_holder_marko_default = "\n          .zStream { color: var(--M_packages-1bruntime-19tags-1bsrc-1b__tests__-1bfixtures-1bpatch-19created-19streaming-19await-19body-19style-19tag-19nonce-1btags-1bholder-1amarko_0); }\n        ";

// tags/holder.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $setup$1 = [[[
	"PatchTryBody:#text/0",
	"__tests__/tags/holder.marko_1*content",
	"",
	"__tests__/tags/holder.marko_4*content"
]]];
_shells({
	"__tests__/tags/holder.marko_3*content": "__tests__/tags/holder.marko_3*content PatchStyleShell:=#style/0; bD ;<style></style><p class=zStream> </p>",
	"__tests__/tags/holder.marko_1*content": "__tests__/tags/holder.marko_1*content; ;<section></section>",
	"__tests__/tags/holder.marko": [$setup$1, ";b%;<!><!><!>"],
	"__tests__/tags/holder.marko_2*shell": [[[["PatchAwaitBody:#text/0", "__tests__/tags/holder.marko_3*content"]]], ";b%;<!><!><!>"]
});
var holder_default = _template("__tests__/tags/holder.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_tint = _client_guard($scope0_reason, 2), $wg__input_items = _write_guard($scope0_reason, 1), $wg__input_tint = _write_guard($scope0_reason, 2), $ui__input_items = _unfilled_if($scope0_reason, 1), $wi__input_items__OR__input_tint = _write_if($scope0_reason, 0), $cg__input_items = _client_guard($scope0_reason, 1), $ui__input_tint = _unfilled_if($scope0_reason, 2), $wi__input_items = _write_if($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $input_tint__closures = new Set();
	const $input_items__closures = new Set();
	_try($scope0_id, "#text/0", () => {
		const $scope1_reason = _scope_reason();
		const $scope1_id = _scope_id();
		_html("<section>");
		_for_of(input.items, (item) => {
			const $scope2_id = _scope_id();
			_await($scope2_id, "#text/0", item.promise, (value) => {
				const $scope3_id = _scope_id();
				_html(`${_style_html(`${_escape_style_value(input.tint, $scope3_id, "#style/0", "--M_packages-1bruntime-19tags-1bsrc-1b__tests__-1bfixtures-1bpatch-19created-19streaming-19await-19body-19style-19tag-19nonce-1btags-1bholder-1amarko_0", $scope0_reason, 2)};`)}${_el_mark($scope3_id, "#style/0", $wg__input_tint)}<p class=zStream>${_text_mark($scope3_id, "#text/1", value, $wg__input_items, $scope0_reason, 1)}</p>`);
				_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope3_id, "__tests__/tags/holder.marko_3_input_tint#0:4/subscribe", $cg__input_tint);
				_subscribe(_unfilled_if($scope0_reason, 2) && $input_tint__closures, _scope($scope3_id, {}, "__tests__/tags/holder.marko", "4:8"), $cg__input_tint && "__tests__/tags/holder.marko_3_input_tint#0:4/subscribe", $wg__input_items || $wg__input_tint);
				$wg__input_items || $wg__input_tint || _resume_branch($scope3_id);
			}, 1, 0, 0, 0, $scope0_reason, 1);
			$wi__input_items__OR__input_tint && _scope($scope2_id, { _: _scope_with_id($scope1_id) }, "__tests__/tags/holder.marko", "3:6");
		}, "id", $scope1_id, "#section/0", 1, 1, 1, 0, 0, "__tests__/tags/holder.marko_2*shell", $scope0_reason, 1);
		_html(`</section>${_el_mark($scope1_id, "#section/0")}`);
		_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope1_id, "__tests__/tags/holder.marko_1_input_items#0:3/subscribe", $cg__input_items);
		_subscribe(_unfilled_if($scope0_reason, 1) && $input_items__closures, _scope($scope1_id, { _: $wi__input_items__OR__input_tint && _scope_with_id($scope0_id) }, "__tests__/tags/holder.marko", "1:2"), $cg__input_items && "__tests__/tags/holder.marko_1_input_items#0:3/subscribe");
	}, () => {
		_scope_reason();
		const $scope4_id = _scope_id();
		_html("loading");
	}, void 0, "__tests__/tags/holder.marko_4*content");
	_scope($scope0_id, {
		input_tint: $wi__input_items && ($ui__input_items || $ui__input_tint) && input.tint,
		"ClosureScopes:input_tint/6": _write_if($scope0_reason, 2) && ($ui__input_tint || $ui__input_items) && $input_tint__closures,
		"ClosureScopes:input_items/5": $wi__input_items && $ui__input_items && $input_items__closures
	}, "__tests__/tags/holder.marko", 0, { input_tint: ["input.tint"] }) || _filled_guard($scope0_reason, 2) && $ui__input_items && _patch_write($scope0_id, "PatchMarkedWrite:input_tint", input.tint, !_server_guard($scope0_reason, 2)) && $cg__input_items && _patch_subscribers($scope0_id, "__tests__/tags/holder.marko_0_input_tint#4/subscribers", "input_tint");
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
	_set_scope_reason(_updates_from($scope0_reason, 0) << 1 | _updates_from($scope0_reason, 1) << 3 | _updates_from($scope0_reason, 2) << 5);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	holder_default({
		items: input.items,
		tint: input.tint
	});
	_patch_child_end();
	_scope($scope0_id, { "#childScope/0": _existing_scope($childScope) }, "__tests__/template.marko", 0);
}, 1);
