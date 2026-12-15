// template.marko
_shells({ a: "a !a2; b b bD ;<a href=/x class=bad>bad</a><button>save</button><a href=/next class=stay>stay</a><p> </p>" });
function $saveFn2() {}
_resume("a0", $saveFn2);
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let page = input.page;
	const $saveFn = $saveFn2;
	let [save] = _action($scope0_id, "a1");
	_html(`<a href=/x class=bad>bad</a>${_el_mark($scope0_id, "a")}<button>save</button>${_el_mark($scope0_id, "b")}<a href=/next class=stay>stay</a>${_el_mark($scope0_id, "c")}<p>${_text_mark($scope0_id, "d", page)}</p>`);
	_script($scope0_id, "a2");
	_patch_write($scope0_id, "wj", $saveFn, 1);
	_patch_write($scope0_id, "wl", save, 1);
	_patch_let($scope0_id, "a3", page, 1, $scope0_reason, 0);
	_scope($scope0_id, {
		h: page,
		j: $saveFn,
		l: save
	});
}, 1);
