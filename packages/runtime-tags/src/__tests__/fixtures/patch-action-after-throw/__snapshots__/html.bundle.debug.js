// template.marko
const $template = "<a href=/x class=bad>bad</a><button>save</button><a href=/next class=stay>stay</a><p> </p>";
const $walks = " b b bD l";
const $setup = [[], ["__tests__/template.marko_0"]];
_shells({ "__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko_0; b b bD ;<a href=/x class=bad>bad</a><button>save</button><a href=/next class=stay>stay</a><p> </p>" });
function $saveFn2() {}
_resume("__tests__/template.marko_0/saveFn2", $saveFn2);
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let page = input.page;
	const $saveFn = $saveFn2;
	let [save] = _action($scope0_id, "__tests__/template.marko_0_$pattern#10/action");
	_html(`<a href=/x class=bad>bad</a>${_el_mark($scope0_id, "#a/0")}<button>save</button>${_el_mark($scope0_id, "#button/1")}<a href=/next class=stay>stay</a>${_el_mark($scope0_id, "#a/2")}<p>${_text_mark($scope0_id, "#text/3", page)}</p>`);
	_script($scope0_id, "__tests__/template.marko_0");
	_patch_write($scope0_id, "PatchWrite:$saveFn", $saveFn, 1);
	_patch_write($scope0_id, "PatchWrite:save", save, 1);
	_patch_let($scope0_id, "__tests__/template.marko_0_page#7/fill", page, 1, $scope0_reason, 0);
	_scope($scope0_id, {
		page,
		$saveFn,
		save
	}, "__tests__/template.marko", 0, {
		page: "1:8",
		$saveFn: 0,
		save: "2:10"
	});
}, 1);
