// template.marko
const $template = "<p> </p><a href=/x class=plain>plain</a><button>type</button>";
const $walks = "D l b b";
const $setup = [[], ["__tests__/template.marko_0"]];
_shells({ "__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko_0;D l b ;<p> </p><a href=/x class=plain>plain</a><button>type</button>" });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let q = input.q;
	_html(`<p>${_text_mark($scope0_id, "#text/0", q)}</p><a href=/x class=plain>plain</a>${_el_mark($scope0_id, "#a/1")}<button>type</button>${_el_mark($scope0_id, "#button/2")}`);
	_script($scope0_id, "__tests__/template.marko_0");
	_patch_let($scope0_id, "__tests__/template.marko_0_q#6/fill", q, 1, $scope0_reason, 0);
	_scope($scope0_id, { q }, "__tests__/template.marko", 0, { q: "1:8" });
}, 1);
