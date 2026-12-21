// tags/member.marko
const $template$2 = "";
const $walks$2 = "";
const $setup$2 = [[]];
_shells({ "__tests__/tags/member.marko": "^__tests__/tags/member.marko," });
var member_default = _template("__tests__/tags/member.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $return = input.name;
	return $return;
});

// tags/guest.marko
const $template$1 = "";
const $walks$1 = "";
const $setup$1 = [[]];
_shells({ "__tests__/tags/guest.marko": "^__tests__/tags/guest.marko," });
var guest_default = _template("__tests__/tags/guest.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $return = "Guest";
	return $return;
});

// template.marko
const $template = "<button>Toggle</button><!><!>";
const $walks = " b%c";
const $setup = [[], ["__tests__/template.marko/effect#0"]];
_shells({ "__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko/effect#0; b%;<button>Toggle</button><!><!>" });
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $global$1 = $global();
	const Label = { content: _content("__tests__/template.marko/content#2", ({ name }) => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason();
		const $nameMemberGuest_scope = _peek_scope_id();
		let text = _dynamic_tag($scope1_id, "#text/0", name ? member_default : guest_default, { name }, 1, 0, 0, 1, $scope1_reason, 0, 0, void 0, 0, 1);
		_var($scope1_id, "#scopeOffset/1", $nameMemberGuest_scope, "__tests__/template.marko/var/text#1");
		const $return = text;
		_scope($scope1_id, {}, "__tests__/template.marko", "4:2");
		return $return;
	}, $scope0_id) };
	let visible = true;
	_html(`<button>Toggle</button>${_el_mark($scope0_id, "#button/0")}`);
	_if(() => {
		if (visible) {
			const $scope2_id = _scope_id();
			const $childScope = _peek_scope_id($scope2_id, "#childScope/0", 1);
			let label = Label.content({ name: $global$1.name });
			$scope0_page && _var($scope2_id, "#scopeOffset/1", $childScope, "__tests__/template.marko/var/label#3");
			_patch_child_end();
			_html(`<p>${_text_mark($scope2_id, "#text/2", label, $scope0_page)}</p>`);
			_fill_global_subscribe("__tests__/template.marko/global/$global_name#5", $scope2_id);
			_scope($scope2_id, { "#childScope/0": $scope0_page && _existing_scope($childScope) }, "__tests__/template.marko", "10:2");
			return 0;
		}
	}, $scope0_id, "#text/1");
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_patch_let($scope0_id, "__tests__/template.marko/fill/visible#4", visible);
	_scope($scope0_id, { visible }, "__tests__/template.marko", 0, { visible: "8:6" });
}, 1);
