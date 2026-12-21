// template.marko
_shells({ a: "a !a1;D lD l ;<h1> </h1><p> </p><button>Sign out</button>" });
function $valueChange(next) {
	console.log(next);
}
_resume("a0", $valueChange);
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	let user = input.user;
	_html(`<h1>${_text_mark($scope0_id, "a", user.name)}</h1><p>${_text_mark($scope0_id, "b", user.address.city)}</p><button>Sign out</button>${_el_mark($scope0_id, "c")}`);
	_script($scope0_id, "a1");
	const $userChange = $valueChange || void 0;
	$scope0_page || _patch_let($scope0_id, "a2", {
		name: user?.name,
		address: { city: user?.address?.city }
	}, $userChange, $scope0_reason, 0);
	_patch_bind($scope0_id, "wh", $userChange);
	_scope($scope0_id, { h: $userChange });
}, 1);
