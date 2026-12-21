// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let show = false;
	_html(`<button>show</button>${_el_mark($scope0_id, "#button/0")}`);
	_if(() => {
		if (show) {
			const $scope1_id = _scope_id();
			_html(`<script${_attrs({
				nonce: $global().cspNonce,
				...input.attrs
			}, "#script/0", $scope1_id, "script")}>window.fromSpread = 1<\/script>${_el_mark($scope1_id, "#script/0")}<style${_attrs({
				nonce: $global().cspNonce,
				...input.attrs
			}, "#style/1", $scope1_id, "style")}>.b { color: blue }</style>${_el_mark($scope1_id, "#style/1")}`);
			_script($scope1_id, "__tests__/template.marko/effect/input_attrs#1");
			_scope($scope1_id, {}, "__tests__/template.marko", "3:2", {
				"EventAttributes:#script/0": ["...input.attrs", "4:19"],
				"EventAttributes:#style/1": ["...input.attrs", "5:18"]
			});
			return 0;
		}
	}, $scope0_id, "#text/1");
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_scope($scope0_id, { input_attrs: input.attrs }, "__tests__/template.marko", 0, { input_attrs: ["input.attrs"] });
}, 1);
