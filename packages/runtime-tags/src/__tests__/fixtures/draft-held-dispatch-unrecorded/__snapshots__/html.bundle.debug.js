// template.marko
const $template = "<p> </p><a href=/x class=plain>plain</a><a href=/y class=go>go</a><button>type</button>";
const $walks = "D l b b b";
const $setup = [[], ["__tests__/template.marko_0_go#10", "__tests__/template.marko_0"]];
_shells({ "__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko_0_go#10 __tests__/template.marko_0;D l b b ;<p> </p><a href=/x class=plain>plain</a><a href=/y class=go>go</a><button>type</button>" });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let q = input.q;
	let [go] = _action($scope0_id, "__tests__/template.marko_0_$pattern#9/action");
	_html(`<p>${_text_mark($scope0_id, "#text/0", q)}</p><a href=/x class=plain>plain</a>${_el_mark($scope0_id, "#a/1")}<a href=/y class=go>go</a>${_el_mark($scope0_id, "#a/2")}<button>type</button>${_el_mark($scope0_id, "#button/3")}`);
	_script($scope0_id, "__tests__/template.marko_0_go#10");
	_script($scope0_id, "__tests__/template.marko_0");
	_patch_write($scope0_id, "PatchWrite:go", go, 1);
	_patch_let($scope0_id, "__tests__/template.marko_0_q#7/fill", q, 1, $scope0_reason, 0);
	_scope($scope0_id, {
		q,
		go
	}, "__tests__/template.marko", 0, {
		q: "1:8",
		go: "2:10"
	});
}, 1);
