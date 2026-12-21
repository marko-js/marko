// template.marko
const attrs = { "data-x": "x" };
const ownAttrs = { nonce: "own" };
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let show = false;
	_html(`<button>show</button>${_el_mark($scope0_id, "#button/0")}`);
	_if(() => {
		if (show) {
			const $scope1_id = _scope_id();
			_html(`<style${_attrs({
				nonce: $global().cspNonce,
				...attrs
			}, "#style/0", $scope1_id, "style")}>.f { color: olive }</style>${_el_mark($scope1_id, "#style/0")}<style${_attrs({
				nonce: $global().cspNonce,
				...ownAttrs
			}, "#style/1", $scope1_id, "style")}>.g { color: navy }</style>${_el_mark($scope1_id, "#style/1")}`);
			_script($scope1_id, "__tests__/template.marko/effect#1");
			_scope($scope1_id, {}, "__tests__/template.marko", "5:2", {
				"EventAttributes:#style/0": ["...attrs", "6:18"],
				"EventAttributes:#style/1": ["...ownAttrs", "7:18"]
			});
			return 0;
		}
	}, $scope0_id, "#text/1");
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_scope($scope0_id, {}, "__tests__/template.marko", 0);
}, 1);
