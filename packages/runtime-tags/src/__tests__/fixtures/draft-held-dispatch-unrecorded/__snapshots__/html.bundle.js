// template.marko
_shells({ a: "a !a1 a2;D l b b ;<p> </p><a href=/x class=plain>plain</a><a href=/y class=go>go</a><button>type</button>" });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let q = input.q;
	let [go] = _action($scope0_id, "a0");
	_html(`<p>${_text_mark($scope0_id, "a", q)}</p><a href=/x class=plain>plain</a>${_el_mark($scope0_id, "b")}<a href=/y class=go>go</a>${_el_mark($scope0_id, "c")}<button>type</button>${_el_mark($scope0_id, "d")}`);
	_script($scope0_id, "a1");
	_script($scope0_id, "a2");
	_patch_write($scope0_id, "wk", go, 1);
	_patch_let($scope0_id, "a3", q, 1, $scope0_reason, 0);
	_scope($scope0_id, {
		h: q,
		k: go
	});
}, 1);
