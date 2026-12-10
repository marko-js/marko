// template.marko
_shells({ a: "a !a1; bD lD ;<button>t</button><p> </p><i> </i>" });
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $global$1 = $global();
	let n = 0;
	_html(`<button>t</button>${_el_mark($scope0_id, "a")}<p>${_text_mark($scope0_id, "b", n + $global$1.a + $global$1.b)}</p><i>${_text_mark($scope0_id, "c", $global$1.b + n + $global$1.a)}</i>`);
	_fill_global_subscribe("a0", $scope0_id, 1);
	_script($scope0_id, "a1");
	_patch_let($scope0_id, "a2", n);
	_scope($scope0_id, { d: n });
}, 1);
