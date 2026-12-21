// template.marko
const $template = "<!><!><button> </button>";
const $walks = "b1b D l";
const $setup = [[], ["__tests__/template.marko/effect#1"]];
_shells({ "__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko/effect#1;b1b D ;<!><!><button> </button>" });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let clicks = 0;
	const $inputtag_scope = _peek_scope_id();
	let el = _dynamic_tag($scope0_id, "#text/0", input.tag, {}, 2, 0, 0, 1, $scope0_reason, 0, 0, void 0, 0, "__tests__/template.marko/var/el#0");
	_var($scope0_id, "#scopeOffset/1", $inputtag_scope, "__tests__/template.marko/var/el#0");
	_html(`<button>${_text_mark($scope0_id, "#text/3", clicks)}</button>${_el_mark($scope0_id, "#button/2")}`);
	_script($scope0_id, "__tests__/template.marko/effect#1");
	_patch_let($scope0_id, "__tests__/template.marko/fill/clicks#2", clicks);
	_scope($scope0_id, {
		clicks,
		el
	}, "__tests__/template.marko", 0, {
		clicks: "1:6",
		el: "2:15"
	});
}, 1);
