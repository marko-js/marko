// template.marko
const $template = "<h1> </h1><p> </p><button>Sign out</button>";
const $walks = "D lD l b";
const $setup = [[], ["__tests__/template.marko/effect#1"]];
_shells({ "__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko/effect#1;D lD l ;<h1> </h1><p> </p><button>Sign out</button>" });
function $valueChange(next) {
	console.log(next);
}
_resume("__tests__/template.marko/fn/$valueChange#0", $valueChange);
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	let user = input.user;
	_html(`<h1>${_text_mark($scope0_id, "#text/0", user.name)}</h1><p>${_text_mark($scope0_id, "#text/1", user.address.city)}</p><button>Sign out</button>${_el_mark($scope0_id, "#button/2")}`);
	_script($scope0_id, "__tests__/template.marko/effect#1");
	const $userChange = $valueChange || void 0;
	$scope0_page || _patch_let($scope0_id, "__tests__/template.marko/fill/user#2", {
		name: user?.name,
		address: { city: user?.address?.city }
	}, $userChange, $scope0_reason, 0);
	_patch_bind($scope0_id, "PatchWrite:TagVariableChange:user", $userChange);
	_scope($scope0_id, { "TagVariableChange:user": $userChange }, "__tests__/template.marko", 0, { "TagVariableChange:user": ["userChange", "1:6"] });
}, 1);
