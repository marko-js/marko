// template.marko
_shells({ a: "a !a0;D l b ;<p> </p><a href=/x class=plain>plain</a><button>type</button>" });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let q = input.q;
	_html(`<p>${_text_mark($scope0_id, "a", q)}</p><a href=/x class=plain>plain</a>${_el_mark($scope0_id, "b")}<button>type</button>${_el_mark($scope0_id, "c")}`);
	_script($scope0_id, "a0");
	_patch_let($scope0_id, "a1", q, 1, $scope0_reason, 0);
	_scope($scope0_id, { g: q });
}, 1);
