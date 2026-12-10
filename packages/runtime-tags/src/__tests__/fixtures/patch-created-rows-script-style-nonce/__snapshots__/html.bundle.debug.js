// tags/holder.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $setup$1 = [[]];
_shells({
	"__tests__/tags/holder.marko": "__tests__/tags/holder.marko;b%;<!><!><!>",
	"__tests__/tags/holder.marko_1*shell": "__tests__/tags/holder.marko_1*shell PatchNonce:=#script/0=#style/1=#style/2!__tests__/tags/holder.marko_1_input_attrs#0:4; b b bD ;<script>window.fromFor = 1<\/script><style>.x { color: red }</style><style>.y { color: blue }</style><p> </p>"
});
var holder_default = _template("__tests__/tags/holder.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_items = _unfilled_if($scope0_reason, 0), $fg__input_attrs = _filled_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	_for_of(input.items, (item) => {
		const $scope1_id = _scope_id();
		_html(`<script${_attr_nonce()}>window.fromFor = 1<\/script><style${_attr_nonce()}>.x { color: red }</style><style${_attrs({
			nonce: _patch_nonce(),
			...input.attrs
		}, "#style/2", $scope1_id, "style", 2, $scope0_reason, 1)}>.y { color: blue }</style>${_el_mark($scope1_id, "#style/2")}<p>${_text_mark($scope1_id, "#text/3", item.id, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</p>`);
		_script($scope1_id, "__tests__/tags/holder.marko_1_input_attrs#0:4");
		_client_guard($scope0_reason, 1) && _patch_render($scope1_id, "__tests__/tags/holder.marko_1_input_attrs#0:4/setup");
		_scope($scope1_id, { _: _write_if($scope0_reason, 1) && _scope_with_id($scope0_id) }, "__tests__/tags/holder.marko", "1:2", { "EventAttributes:#style/2": ["...input.attrs", "4:18"] });
	}, "id", $scope0_id, "#text/0", 1, 1, 1, 0, 0, "__tests__/tags/holder.marko_1*shell", $scope0_reason, 0);
	$fg__input_attrs && _client_guard($scope0_reason, 0) && _patch_render($scope0_id, "__tests__/tags/holder.marko_1_input_attrs#0:4/setup", "input_attrs");
	_scope($scope0_id, { input_attrs: _write_if($scope0_reason, 0) && ($ui__input_items || _unfilled_if($scope0_reason, 1)) && input.attrs }, "__tests__/tags/holder.marko", 0, { input_attrs: ["input.attrs"] }) || $fg__input_attrs && $ui__input_items && _patch_write($scope0_id, "PatchMarkedWrite:input_attrs", input.attrs, !_server_guard($scope0_reason, 1));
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
	_set_scope_reason(_updates_from($scope0_reason, 0) << 1 | _updates_from($scope0_reason, 1) << 3);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	holder_default({
		items: input.items,
		attrs: input.attrs
	});
	_patch_child_end();
	_scope($scope0_id, { "#childScope/0": _existing_scope($childScope) }, "__tests__/template.marko", 0);
}, 1);
