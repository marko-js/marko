// tags/styled.marko
var styled_default = _template("__tests__/tags/styled.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_html(`<script${_attrs({
		nonce: $global().cspNonce,
		...input.attrs
	}, "#script/0", $scope0_id, "script")}>window.fromChild = 1<\/script>${_el_mark($scope0_id, "#script/0")}<style${_attrs({
		nonce: $global().cspNonce,
		...input.attrs
	}, "#style/1", $scope0_id, "style")}>.e { color: teal }</style>${_el_mark($scope0_id, "#style/1")}`);
	_script($scope0_id, "__tests__/tags/styled.marko/effect/input_attrs#0");
	_scope($scope0_id, {}, "__tests__/tags/styled.marko", 0, {
		"EventAttributes:#script/0": ["...input.attrs", "1:17"],
		"EventAttributes:#style/1": ["...input.attrs", "2:16"]
	});
});

// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let show = false;
	_html(`<button>show</button>${_el_mark($scope0_id, "#button/0")}`);
	_if(() => {
		if (show) {
			const $scope1_id = _scope_id();
			const $childScope = _peek_scope_id();
			styled_default({ attrs: input.attrs });
			_scope($scope1_id, { "#childScope/0": _write_if($scope0_reason, 0) && _existing_scope($childScope) }, "__tests__/template.marko", "3:2");
			return 0;
		}
	}, $scope0_id, "#text/1");
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_scope($scope0_id, { input_attrs: input.attrs }, "__tests__/template.marko", 0, { input_attrs: ["input.attrs"] });
}, 1);
