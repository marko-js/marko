// template.marko
_shells({
	a: "a;D%bD ;<main><!><p> </p></main>",
	a1: "a1; ;<script>\n      { const main = document.querySelector(\"main\");\n      main.dataset.ran = (+main.dataset.ran || 0) + 1;\n      main.dataset.nonce = document.currentScript.getAttribute(\"nonce\");\n      main.dataset.connected = document.currentScript.isConnected; }\n    <\/script>"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_show = _unfilled_if($scope0_reason, 0), $fg__input_nonce = _filled_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	_html("<main>");
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_html(`<script${_attr("nonce", input.nonce, $scope1_id, "a", $scope0_reason, 1)}>
      { const main = document.querySelector("main");
      main.dataset.ran = (+main.dataset.ran || 0) + 1;
      main.dataset.nonce = document.currentScript.getAttribute("nonce");
      main.dataset.connected = document.currentScript.isConnected; }
    <\/script>${_el_mark($scope1_id, "a", _write_guard($scope0_reason, 1))}`);
			_client_guard($scope0_reason, 1) && _patch_render($scope1_id, "a0");
			_scope($scope1_id, { _: _write_if($scope0_reason, 1) && _scope_with_id($scope0_id) });
			return 0;
		}
	}, $scope0_id, "a", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["a1"], $scope0_reason, 0);
	_html(`<p>${_text_mark($scope0_id, "b", input.note, _write_guard($scope0_reason, 2), $scope0_reason, 2)}</p></main>`);
	$fg__input_nonce && _client_guard($scope0_reason, 0) && _patch_render($scope0_id, "a0", "f");
	_scope($scope0_id, { f: _write_if($scope0_reason, 0) && ($ui__input_show || _unfilled_if($scope0_reason, 1)) && input.nonce }) || $fg__input_nonce && $ui__input_show && _patch_write($scope0_id, "xf", input.nonce, !_server_guard($scope0_reason, 1));
}, 1);
