// template.marko
_shells({ a: "a !a2; b%;<button>t</button><!><!>" });
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $global$1 = $global();
	let open = true;
	_html(`<button>t</button>${_el_mark($scope0_id, "a")}`);
	_if(() => {
		{
			const $scope1_id = _scope_id();
			const loud = $global$1.brand + "!";
			_fill_global_subscribe("a1", $scope1_id);
			_script($scope1_id, "a0", 0);
			_scope($scope1_id, { a: loud });
			return 0;
		}
	}, $scope0_id, "b");
	_script($scope0_id, "a2");
	_patch_let($scope0_id, "a3", open);
	_scope($scope0_id, { c: open });
}, 1);
