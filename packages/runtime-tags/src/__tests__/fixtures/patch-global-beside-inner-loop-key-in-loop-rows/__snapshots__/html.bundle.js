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
		forUntil(2, 0, 1, (j) => {
			const $scope2_id = _scope_id();
			_html(`<b>${_text_mark($scope2_id, "a", i + "." + j + $global$1.x, $scope0_page)}</b>`);
			_fill_global_subscribe("a0", $scope2_id, 1);
			_scope($scope2_id, {
				M: $scope0_page && j,
				_: _scope_with_id($scope1_id)
			});
		});
		_scope($scope1_id, { M: i });
	}, 0, $scope0_id, "b", 1, 1, 1, "</ul>");
	_script($scope0_id, "a1");
	_patch_let($scope0_id, "a2", n);
	_scope($scope0_id, { c: n });
}, 1);
