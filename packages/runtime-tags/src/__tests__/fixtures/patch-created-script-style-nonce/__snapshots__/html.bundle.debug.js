// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = [[]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko;b%;<!><!><!>",
	"__tests__/template.marko_1*shell": "__tests__/template.marko_1*shell PatchNonce:=#script/0=#style/1=#style/2!__tests__/template.marko_1_input_attrs#0:4; b b ;<script>window.fromBranch = 1<\/script><style>.x { color: red }</style><style>.y { color: blue }</style>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_show = _unfilled_if($scope0_reason, 0), $fg__input_attrs = _filled_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_html(`<script${_attr_nonce()}>window.fromBranch = 1<\/script><style${_attr_nonce()}>.x { color: red }</style><style${_attrs({
				nonce: _patch_nonce(),
				...input.attrs
			}, "#style/2", $scope1_id, "style", 2, $scope0_reason, 1)}>.y { color: blue }</style>${_el_mark($scope1_id, "#style/2")}`);
			_script($scope1_id, "__tests__/template.marko_1_input_attrs#0:4");
			_client_guard($scope0_reason, 1) && _patch_render($scope1_id, "__tests__/template.marko_1_input_attrs#0:4/setup");
			_scope($scope1_id, { _: _write_if($scope0_reason, 1) && _scope_with_id($scope0_id) }, "__tests__/template.marko", "1:2", { "EventAttributes:#style/2": ["...input.attrs", "4:18"] });
			return 0;
		}
	}, $scope0_id, "#text/0", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["__tests__/template.marko_1*shell"], $scope0_reason, 0);
	$fg__input_attrs && _client_guard($scope0_reason, 0) && _patch_render($scope0_id, "__tests__/template.marko_1_input_attrs#0:4/setup", "input_attrs");
	_scope($scope0_id, { input_attrs: _write_if($scope0_reason, 0) && ($ui__input_show || _unfilled_if($scope0_reason, 1)) && input.attrs }, "__tests__/template.marko", 0, { input_attrs: ["input.attrs"] }) || $fg__input_attrs && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_attrs", input.attrs, !_server_guard($scope0_reason, 1));
}, 1);
