// template.marko
_shells({ a: "a !a1; b%;<button>t</button><!><!>" });
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_page_render();
	$global();
	let open = false;
	_html(`<button>t</button>${_el_mark($scope0_id, "a")}`);
	_if(() => {}, $scope0_id, "b", 1, 1, 0, 0, 1);
	_script($scope0_id, "a1");
	_patch_let($scope0_id, "a2", open);
	_scope($scope0_id, { c: open });
}, 1);
