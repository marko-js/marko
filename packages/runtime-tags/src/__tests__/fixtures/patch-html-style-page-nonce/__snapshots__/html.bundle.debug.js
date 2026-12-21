// template.marko
const $template = "<!><!><style></style>";
const $walks = "b%b b";
const $setup = [["PatchNonce:=#style/1"], ["__tests__/template.marko/effect/input_attrs#0"]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko PatchNonce:=#style/1!__tests__/template.marko/effect/input_attrs#0;b%b ;<!><!><style></style>",
	"__tests__/template.marko/shell#2": "__tests__/template.marko/shell#2 PatchNonce:=#style/0=#style/1!__tests__/template.marko/effect/input_attrs#1; b ;<style>p.s { color: red }</style><style>p.t { color: green }</style>",
	"__tests__/template.marko/shell#4": "__tests__/template.marko/shell#4,<p>a</p>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wi__input_page = _write_if($scope0_reason, 0), $ui__input_page = _unfilled_if($scope0_reason, 0), $fg__input_attrs = _filled_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	_if(() => {
		if (input.page === 0) {
			const $scope2_id = _scope_id();
			_html("<p>a</p>");
			$wi__input_page && _scope($scope2_id, {}, "__tests__/template.marko", "1:2");
			return 0;
		} else {
			const $scope1_id = _scope_id();
			_html(`<style${_attr_nonce()}>p.s { color: red }</style><style${_attrs({
				nonce: _patch_nonce(),
				...input.attrs
			}, "#style/1", $scope1_id, "style", 2, $scope0_reason, 1)}>p.t { color: green }</style>${_el_mark($scope1_id, "#style/1")}`);
			_script($scope1_id, "__tests__/template.marko/effect/input_attrs#1");
			_client_guard($scope0_reason, 1) && _patch_render($scope1_id, "__tests__/template.marko/setup/input_attrs#3");
			_scope($scope1_id, { _: _write_if($scope0_reason, 1) && _scope_with_id($scope0_id) }, "__tests__/template.marko", "4:2", { "EventAttributes:#style/1": ["...input.attrs", "6:18"] });
			return 1;
		}
	}, $scope0_id, "#text/0", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["__tests__/template.marko/shell#4", "__tests__/template.marko/shell#2"], $scope0_reason, 0);
	_html(`<style${_attrs({
		nonce: _patch_nonce(),
		...input.attrs
	}, "#style/1", $scope0_id, "style", 2, $scope0_reason, 1)}>${_escape_style(`p.u { --page: ${_to_text(input.page)} }`, $scope0_id, "PatchTextContent:#style/1", $scope0_reason, 0)}</style>${_el_mark($scope0_id, "#style/1")}`);
	_script($scope0_id, "__tests__/template.marko/effect/input_attrs#0");
	$fg__input_attrs && _client_guard($scope0_reason, 0) && _patch_render($scope0_id, "__tests__/template.marko/setup/input_attrs#3", "input_attrs");
	_scope($scope0_id, { input_attrs: $wi__input_page && ($ui__input_page || _unfilled_if($scope0_reason, 1)) && input.attrs }, "__tests__/template.marko", 0, {
		input_attrs: ["input.attrs"],
		"EventAttributes:#style/1": ["...input.attrs", "8:16"]
	}) || $fg__input_attrs && $ui__input_page && _patch_write($scope0_id, "PatchMarkedWrite:input_attrs", input.attrs, !_server_guard($scope0_reason, 1));
}, 1);
