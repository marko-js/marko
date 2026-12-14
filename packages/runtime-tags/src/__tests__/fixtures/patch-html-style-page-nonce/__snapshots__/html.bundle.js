// template.marko
_shells({
	a: "a N=b!a4;b%b ;<!><!><style></style>",
	a3: "a3 N=a=b!a0; b ;<style>p.s { color: red }</style><style>p.t { color: green }</style>",
	a2: "a2,<p>a</p>"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wi__input_page = _write_if($scope0_reason, 0), $ui__input_page = _unfilled_if($scope0_reason, 0), $fg__input_attrs = _filled_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	_if(() => {
		if (input.page === 0) {
			const $scope2_id = _scope_id();
			_html("<p>a</p>");
			$wi__input_page && _scope($scope2_id, {});
			return 0;
		} else {
			const $scope1_id = _scope_id();
			_html(`<style${_attr_nonce()}>p.s { color: red }</style><style${_attrs({
				nonce: _patch_nonce(),
				...input.attrs
			}, "b", $scope1_id, "style", 2, $scope0_reason, 1)}>p.t { color: green }</style>${_el_mark($scope1_id, "b")}`);
			_script($scope1_id, "a0");
			_client_guard($scope0_reason, 1) && _patch_render($scope1_id, "a1");
			_scope($scope1_id, { _: _write_if($scope0_reason, 1) && _scope_with_id($scope0_id) });
			return 1;
		}
	}, $scope0_id, "a", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["a2", "a3"], $scope0_reason, 0);
	_html(`<style${_attrs({
		nonce: _patch_nonce(),
		...input.attrs
	}, "b", $scope0_id, "style", 2, $scope0_reason, 1)}>${_escape_style(`p.u { --page: ${_to_text(input.page)} }`, $scope0_id, "mb", $scope0_reason, 0)}</style>${_el_mark($scope0_id, "b")}`);
	_script($scope0_id, "a4");
	$fg__input_attrs && _client_guard($scope0_reason, 0) && _patch_render($scope0_id, "a1", "f");
	_scope($scope0_id, { f: $wi__input_page && ($ui__input_page || _unfilled_if($scope0_reason, 1)) && input.attrs }) || $fg__input_attrs && $ui__input_page && _patch_write($scope0_id, "xf", input.attrs, !_server_guard($scope0_reason, 1));
}, 1);
