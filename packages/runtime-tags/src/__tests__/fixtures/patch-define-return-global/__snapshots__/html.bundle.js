// tags/member.marko
_shells({ c: "c," });
var member_default = _template("c", (input) => {
	_scope_reason();
	_scope_id();
	return input.name;
});

// tags/guest.marko
_shells({ b: "b," });
var guest_default = _template("b", (input) => {
	_scope_reason();
	_scope_id();
	return "Guest";
});

// template.marko
_shells({ a: "a !a0; b%;<button>Toggle</button><!><!>" });
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $global$1 = $global();
	const Label = { content: _content("a2", ({ name }) => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason();
		const $nameMemberGuest_scope = _peek_scope_id();
		let text = _dynamic_tag($scope1_id, "a", name ? member_default : guest_default, { name }, 1, 0, 0, 1, $scope1_reason, 0);
		_var($scope1_id, "b", $nameMemberGuest_scope, "a1");
		const $return = text;
		_scope($scope1_id, {});
		return $return;
	}, $scope0_id) };
	let visible = true;
	_html(`<button>Toggle</button>${_el_mark($scope0_id, "a")}`);
	_if(() => {
		{
			const $scope2_id = _scope_id();
			const $childScope = _peek_scope_id($scope2_id, "a", 1);
			let label = Label.content({ name: $global$1.name });
			$scope0_page && _var($scope2_id, "b", $childScope, "a3");
			_patch_child_end();
			_html(`<p>${_text_mark($scope2_id, "c", label, $scope0_page)}</p>`);
			_fill_global_subscribe("a5", $scope2_id);
			_scope($scope2_id, { a: $scope0_page && _existing_scope($childScope) });
			return 0;
		}
	}, $scope0_id, "b");
	_script($scope0_id, "a0");
	_patch_let($scope0_id, "a4", visible);
	_scope($scope0_id, { c: visible });
}, 1);
