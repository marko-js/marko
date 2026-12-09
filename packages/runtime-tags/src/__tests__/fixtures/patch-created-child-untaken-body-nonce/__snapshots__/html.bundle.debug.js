// tags/child.marko
const $template$1 = "<script>window.fromChild = (window.fromChild || 0) + 1<\/script><style>.c { color: red }</style><p class=\"c x\"> </p><!><!>";
const $walks$1 = " b bD l%c";
const $setup$1 = [["PatchNonce:=#script/0=#style/1"]];
_shells({
	"__tests__/tags/child.marko": "__tests__/tags/child.marko PatchNonce:=#script/0=#style/1; b bD l%;<script>window.fromChild = (window.fromChild || 0) + 1<\/script><style>.c { color: red }</style><p class=\"c x\"> </p><!><!>",
	"__tests__/tags/child.marko_1*shell": "__tests__/tags/child.marko_1*shell,<body><p>document</p></body>"
});
var child_default = _template("__tests__/tags/child.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<script${_attr_nonce()}>window.fromChild = (window.fromChild || 0) + 1<\/script><style${_attr_nonce()}>.c { color: red }</style><p class="c x">${_text_mark($scope0_id, "#text/2", input.label, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</p>`);
	_if(() => {
		if (input.doc) {
			const $scope1_id = _scope_id();
			_html("<body><p>document</p>"), _trailers("</body>");
			_write_if($scope0_reason, 1) && _scope($scope1_id, {}, "__tests__/tags/child.marko", "4:2");
			return 0;
		}
	}, $scope0_id, "#text/3", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["__tests__/tags/child.marko_1*shell"], $scope0_reason, 1);
	_scope($scope0_id, {}, "__tests__/tags/child.marko", 0);
}, 1);

// template.marko
const $template = "<h1> </h1><!><!>";
const $walks = "D l%c";
const $setup = [[]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko;D l%;<h1> </h1><!><!>",
	"__tests__/template.marko_1*shell": [[
		[],
		[],
		["#childScope/0>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&b`)($walks$1)};${/*@__PURE__*/ ((_w0) => `${_w0}<!>`)($template$1)}`]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_show = _unfilled_if($scope0_reason, 1), $fg__input_label = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	_html(`<h1>${_text_mark($scope0_id, "#text/0", input.label, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</h1>`);
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_set_scope_reason(_updates_from($scope0_reason, 0) << 1);
			const $childScope = _peek_scope_id($scope1_id, "#childScope/0", 0);
			child_default({ label: input.label });
			_patch_child_end();
			_client_guard($scope0_reason, 0) && _patch_render($scope1_id, "__tests__/template.marko_1_input_label#0:4/setup");
			_scope($scope1_id, {
				_: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id),
				"#childScope/0": _existing_scope($childScope)
			}, "__tests__/template.marko", "2:2");
			return 0;
		}
	}, $scope0_id, "#text/1", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["__tests__/template.marko_1*shell"], $scope0_reason, 1);
	$fg__input_label && _client_guard($scope0_reason, 1) && _patch_render($scope0_id, "__tests__/template.marko_1_input_label#0:4/setup", "input_label");
	_scope($scope0_id, { input_label: _write_if($scope0_reason, 1) && ($ui__input_show || _unfilled_if($scope0_reason, 0)) && input.label }, "__tests__/template.marko", 0, { input_label: ["input.label"] }) || $fg__input_label && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_label", input.label, !_server_guard($scope0_reason, 0));
}, 1);
