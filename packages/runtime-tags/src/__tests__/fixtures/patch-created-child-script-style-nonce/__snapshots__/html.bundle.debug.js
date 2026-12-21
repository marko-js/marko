// tags/styled.marko
const $template$2 = "<script>window.fromChild = 1<\/script><style>.x { color: red }</style><style>.y { color: blue }</style>";
const $walks$2 = " b b b";
const $setup$2 = [["PatchNonce:=#script/0=#style/1=#style/2"], ["__tests__/tags/styled.marko/effect/input_attrs#0"]];
_shells({ "__tests__/tags/styled.marko": "__tests__/tags/styled.marko PatchNonce:=#script/0=#style/1=#style/2!__tests__/tags/styled.marko/effect/input_attrs#0; b b ;<script>window.fromChild = 1<\/script><style>.x { color: red }</style><style>.y { color: blue }</style>" });
var styled_default = _template("__tests__/tags/styled.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<script${_attr_nonce()}>window.fromChild = 1<\/script><style${_attr_nonce()}>.x { color: red }</style><style${_attrs({
		nonce: _patch_nonce(),
		...input.attrs
	}, "#style/2", $scope0_id, "style", 2, $scope0_reason, 0)}>.y { color: blue }</style>${_el_mark($scope0_id, "#style/2")}`);
	_script($scope0_id, "__tests__/tags/styled.marko/effect/input_attrs#0");
	_scope($scope0_id, {}, "__tests__/tags/styled.marko", 0, { "EventAttributes:#style/2": ["...input.attrs", "3:16"] });
});

// tags/holder.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $setup$1 = [[]];
_shells({
	"__tests__/tags/holder.marko": "__tests__/tags/holder.marko;b%;<!><!><!>",
	"__tests__/tags/holder.marko/shell#0": [[
		[],
		[],
		["#childScope/0>", $setup$2]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks$2)};${$template$2}`]
});
var holder_default = _template("__tests__/tags/holder.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_show = _unfilled_if($scope0_reason, 0), $fg__input_attrs = _filled_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_set_scope_reason(_updates_from($scope0_reason, 1) << 1);
			const $childScope = _peek_scope_id($scope1_id, "#childScope/0", 0);
			styled_default({ attrs: input.attrs });
			_patch_child_end();
			_client_guard($scope0_reason, 1) && _patch_render($scope1_id, "__tests__/tags/holder.marko/setup/input_attrs#1");
			_scope($scope1_id, {
				_: _write_if($scope0_reason, 1) && _scope_with_id($scope0_id),
				"#childScope/0": _existing_scope($childScope)
			}, "__tests__/tags/holder.marko", "1:2");
			return 0;
		}
	}, $scope0_id, "#text/0", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["__tests__/tags/holder.marko/shell#0"], $scope0_reason, 0);
	$fg__input_attrs && _client_guard($scope0_reason, 0) && _patch_render($scope0_id, "__tests__/tags/holder.marko/setup/input_attrs#1", "input_attrs");
	_scope($scope0_id, { input_attrs: _write_if($scope0_reason, 0) && ($ui__input_show || _unfilled_if($scope0_reason, 1)) && input.attrs }, "__tests__/tags/holder.marko", 0, { input_attrs: ["input.attrs"] }) || $fg__input_attrs && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_attrs", input.attrs, !_server_guard($scope0_reason, 1));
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
		show: input.show,
		attrs: input.attrs
	});
	_patch_child_end();
	_scope($scope0_id, { "#childScope/0": _existing_scope($childScope) }, "__tests__/template.marko", 0);
}, 1);
