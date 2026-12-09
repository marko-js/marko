// template.marko
_shells({
	a: "a;b%;<!><!><!>",
	a2: "a2 N=a=b=c!a0; b b ;<script>window.fromBranch = 1<\/script><style>.x { color: red }</style><style>.y { color: blue }</style>"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_show = _unfilled_if($scope0_reason, 0), $fg__input_attrs = _filled_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_html(`<script${_attr_nonce()}>window.fromBranch = 1<\/script><style${_attr_nonce()}>.x { color: red }</style><style${_attrs({
				nonce: _patch_nonce(),
				...input.attrs
			}, "c", $scope1_id, "style", 2, $scope0_reason, 1)}>.y { color: blue }</style>${_el_mark($scope1_id, "c")}`);
			_script($scope1_id, "a0");
			_client_guard($scope0_reason, 1) && _patch_render($scope1_id, "a1");
			_scope($scope1_id, { _: _write_if($scope0_reason, 1) && _scope_with_id($scope0_id) });
			return 0;
		}
	}, $scope0_id, "a", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["a2"], $scope0_reason, 0);
	$fg__input_attrs && _client_guard($scope0_reason, 0) && _patch_render($scope0_id, "a1", "e");
	_scope($scope0_id, { e: _write_if($scope0_reason, 0) && ($ui__input_show || _unfilled_if($scope0_reason, 1)) && input.attrs }) || $fg__input_attrs && $ui__input_show && _patch_write($scope0_id, "xe", input.attrs, !_server_guard($scope0_reason, 1));
}, 1);
