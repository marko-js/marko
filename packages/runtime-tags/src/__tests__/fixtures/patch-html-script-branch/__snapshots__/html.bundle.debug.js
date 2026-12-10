// template.marko
const $template = "<main><!><p> </p></main>";
const $walks = "D%bD m";
const $setup = [[]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko;D%bD ;<main><!><p> </p></main>",
	"__tests__/template.marko_1*shell": "__tests__/template.marko_1*shell; ;<script>\n      { const main = document.querySelector(\"main\");\n      main.dataset.ran = (+main.dataset.ran || 0) + 1;\n      main.dataset.nonce = document.currentScript.getAttribute(\"nonce\");\n      main.dataset.connected = document.currentScript.isConnected; }\n    <\/script>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_show = _unfilled_if($scope0_reason, 0), $fg__input_nonce = _filled_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	_html("<main>");
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_html(`<script${_attr("nonce", input.nonce, $scope1_id, "#script/0", $scope0_reason, 1)}>
      { const main = document.querySelector("main");
      main.dataset.ran = (+main.dataset.ran || 0) + 1;
      main.dataset.nonce = document.currentScript.getAttribute("nonce");
      main.dataset.connected = document.currentScript.isConnected; }
    <\/script>${_el_mark($scope1_id, "#script/0", _write_guard($scope0_reason, 1))}`);
			_client_guard($scope0_reason, 1) && _patch_render($scope1_id, "__tests__/template.marko_1_input_nonce#0:5/setup");
			_scope($scope1_id, { _: _write_if($scope0_reason, 1) && _scope_with_id($scope0_id) }, "__tests__/template.marko", "2:4");
			return 0;
		}
	}, $scope0_id, "#text/0", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["__tests__/template.marko_1*shell"], $scope0_reason, 0);
	_html(`<p>${_text_mark($scope0_id, "#text/1", input.note, _write_guard($scope0_reason, 2), $scope0_reason, 2)}</p></main>`);
	$fg__input_nonce && _client_guard($scope0_reason, 0) && _patch_render($scope0_id, "__tests__/template.marko_1_input_nonce#0:5/setup", "input_nonce");
	_scope($scope0_id, { input_nonce: _write_if($scope0_reason, 0) && ($ui__input_show || _unfilled_if($scope0_reason, 1)) && input.nonce }, "__tests__/template.marko", 0, { input_nonce: ["input.nonce"] }) || $fg__input_nonce && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_nonce", input.nonce, !_server_guard($scope0_reason, 1));
}, 1);
