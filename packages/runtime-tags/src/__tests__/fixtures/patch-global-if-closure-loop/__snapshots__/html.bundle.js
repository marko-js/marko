// template.marko
_shells({ a: "a !a2; b%;<button>t</button><!><!>" });
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $global$1 = $global();
	let on = true;
	_html(`<button>t</button>${_el_mark($scope0_id, "a")}`);
	_if(() => {
		{
			const $scope1_id = _scope_id();
			_html(`<em>${_text_mark($scope1_id, "a", $global$1.brand, $scope0_page)}</em>`);
			forOf([1, 2], (x) => {
				const $scope2_id = _scope_id();
				_html(`<i>${_escape(x)}${_text_mark($scope2_id, "b", $global$1.brand, $scope0_page * 2)}</i>`);
				_fill_global_subscribe("a0", $scope2_id, 1);
				_scope($scope2_id, {});
			});
			_fill_global_subscribe("a1", $scope1_id, 1);
			_scope($scope1_id, {});
			return 0;
		}
	}, $scope0_id, "b");
	_script($scope0_id, "a2");
	_patch_let($scope0_id, "a3", on);
	_scope($scope0_id, { c: on });
}, 1);
