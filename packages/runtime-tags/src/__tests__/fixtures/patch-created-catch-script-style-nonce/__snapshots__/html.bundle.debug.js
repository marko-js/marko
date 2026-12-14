// tags/holder.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
function boom() {
	throw new Error("boom");
}
const $setup$1 = [[[
	"PatchTryBody:#text/0",
	"__tests__/tags/holder.marko_2*content",
	"__tests__/tags/holder.marko_1*content"
]]];
_shells({
	"__tests__/tags/holder.marko_2*content": "__tests__/tags/holder.marko_2*content;D ;<p> </p>",
	"__tests__/tags/holder.marko_1*content": "__tests__/tags/holder.marko_1*content PatchNonce:=#script/0=#style/1=#style/2!__tests__/tags/holder.marko_1_input_attrs#0:3",
	"__tests__/tags/holder.marko": [$setup$1, ";b%;<!><!><!>"]
});
var holder_default = _template("__tests__/tags/holder.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_attrs = _client_guard($scope0_reason, 0), $cg__input_fail = _client_guard($scope0_reason, 1), $wg__input_fail = _write_guard($scope0_reason, 1), $wi__input_fail = _write_if($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $input_attrs__closures = new Set();
	const $input_fail__closures = new Set();
	_try($scope0_id, "#text/0", () => {
		const $scope2_reason = _scope_reason();
		const $scope2_id = _scope_id();
		_html(`<p>${_text_mark($scope2_id, "#text/0", input.fail ? boom() : "ok", $wg__input_fail, $scope0_reason, 1)}</p>`);
		_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope2_id, "__tests__/tags/holder.marko_2_input_fail#0:4/subscribe", $cg__input_fail);
		_subscribe(_unfilled_if($scope0_reason, 1) && $input_fail__closures, _scope($scope2_id, { _: $wi__input_fail && _scope_with_id($scope0_id) }, "__tests__/tags/holder.marko", "4:2"), $cg__input_fail && "__tests__/tags/holder.marko_2_input_fail#0:4/subscribe", $wg__input_fail);
		$wg__input_fail || _resume_branch($scope2_id);
	}, void 0, () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_html(`<script${_attr_nonce()}>window.fromCatch = 1<\/script><style${_attr_nonce()}>.x { color: red }</style><style${_attrs({
			nonce: _patch_nonce(),
			...input.attrs
		}, "#style/2", $scope1_id, "style", 2, $scope0_reason, 0)}>.y { color: blue }</style>${_el_mark($scope1_id, "#style/2")}`);
		_script($scope1_id, "__tests__/tags/holder.marko_1_input_attrs#0:3");
		_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope1_id, "__tests__/tags/holder.marko_1_input_attrs#0:3/subscribe", $cg__input_attrs);
		_subscribe(_unfilled_if($scope0_reason, 0) && $input_attrs__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/tags/holder.marko", "6:4", { "EventAttributes:#style/2": ["...input.attrs", "9:20"] }), $cg__input_attrs && "__tests__/tags/holder.marko_1_input_attrs#0:3/subscribe");
	}, 0, "__tests__/tags/holder.marko_1*content", "__tests__/tags/holder.marko_2*content");
	_scope($scope0_id, {
		input_attrs: input.attrs,
		"ClosureScopes:input_attrs/5": _write_if($scope0_reason, 0) && $input_attrs__closures,
		"ClosureScopes:input_fail/6": $wi__input_fail && _unfilled_if($scope0_reason, 1) && $input_fail__closures
	}, "__tests__/tags/holder.marko", 0, { input_attrs: ["input.attrs"] }) || _filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "PatchMarkedWrite:input_attrs", input.attrs, !_server_guard($scope0_reason, 0)) && _patch_subscribers($scope0_id, "__tests__/tags/holder.marko_0_input_attrs#3/subscribers", "input_attrs");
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
	_set_scope_reason(_updates_from($scope0_reason, 1) << 1 | _updates_from($scope0_reason, 0) << 3);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	holder_default({
		fail: input.fail,
		attrs: input.attrs
	});
	_patch_child_end();
	_scope($scope0_id, { "#childScope/0": _existing_scope($childScope) }, "__tests__/template.marko", 0);
}, 1);
