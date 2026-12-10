// template.marko
_shells({ a: "a !a1; b ;<button>+</button><ul></ul>" });
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $global$1 = $global();
	let n = 2;
	_html(`<button>+</button>${_el_mark($scope0_id, "a")}<ul>`);
	_for_until(n, 0, 1, (i) => {
		const $scope1_id = _scope_id();
		const d = [2].map(String)[0];
		_html(`<li>${_text_mark($scope1_id, "a", d + ":" + $global$1.x.y, $scope0_page)}</li>`);
		_fill_global_subscribe("a0", $scope0_id, 1);
		_scope($scope1_id, { b: $scope0_page && d });
	}, 0, $scope0_id, "b", 1, 1, 1, "</ul>", 1);
	_script($scope0_id, "a1");
	_patch_let($scope0_id, "a2", n);
	_scope($scope0_id, { c: n });
}, 1);
