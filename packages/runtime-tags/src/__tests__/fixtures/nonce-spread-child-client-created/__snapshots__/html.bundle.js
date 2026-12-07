// tags/styled.marko
var styled_default = _template("b", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_html(`<script${_attrs({
		nonce: $global().cspNonce,
		...input.attrs
	}, "a", $scope0_id, "script")}>window.fromChild = 1<\/script>${_el_mark($scope0_id, "a")}<style${_attrs({
		nonce: $global().cspNonce,
		...input.attrs
	}, "b", $scope0_id, "style")}>.e { color: teal }</style>${_el_mark($scope0_id, "b")}`);
	_script($scope0_id, "b0");
	_scope($scope0_id, {});
});

// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_html(`<button>show</button>${_el_mark($scope0_id, "a")}`);
	_if(() => {}, $scope0_id, "b");
	_script($scope0_id, "a0");
	_scope($scope0_id, { e: input.attrs });
}, 1);
