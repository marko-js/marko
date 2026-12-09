// child.marko
const $template$1 = "<button class=go> </button>";
const $walks$1 = " D l";
const $setup$1 = [[], ["__tests__/child.marko_0_go#3"]];
_shells({ "__tests__/child.marko": "__tests__/child.marko !__tests__/child.marko_0_go#3; D ;<button class=go> </button>" });
var child_default = _template("__tests__/child.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let [go, pending] = _action($scope0_id, "__tests__/child.marko_0_$pattern#2/action");
	_html(`<button class=go>${_text_mark($scope0_id, "#text/1", pending ? "pending" : "idle", 1, 0, 0)}</button>${_el_mark($scope0_id, "#button/0")}`);
	_script($scope0_id, "__tests__/child.marko_0_go#3");
	_patch_write($scope0_id, "PatchWrite:go", go, 1);
	_scope($scope0_id, { go }, "__tests__/child.marko", 0, { go: "1:10" });
});

// template.marko
const $template = "<button class=open>open</button><a href=/next>next</a><p> </p><!><!>";
const $walks = " b bD l%c";
const $Child_withLoadAssets = withLoadAssets(() => child_default, "__tests__/child.marko", flush, "ready:__tests__/child.marko");
const $setup = [[], ["__tests__/template.marko_0"]];
_shells({ "__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko_0; b bD l%;<button class=open>open</button><a href=/next>next</a><p> </p><!><!>" });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let open = false;
	let status = input.status;
	_html(`<button class=open>open</button>${_el_mark($scope0_id, "#button/0")}<a href=/next>next</a>${_el_mark($scope0_id, "#a/1")}<p>${_text_mark($scope0_id, "#text/2", status)}</p>`);
	_if(() => {
		if (open) {
			const $scope1_id = _scope_id();
			_patch_child(0, "#childScope/1");
			$Child_withLoadAssets({});
			_patch_child_end();
			_scope($scope1_id, {}, "__tests__/template.marko", "7:2");
			return 0;
		}
	}, $scope0_id, "#text/3");
	_script($scope0_id, "__tests__/template.marko_0");
	_patch_let($scope0_id, "__tests__/template.marko_0_open#7/fill", open);
	_patch_let($scope0_id, "__tests__/template.marko_0_status#8/fill", status, 1, $scope0_reason, 0);
	_scope($scope0_id, { status }, "__tests__/template.marko", 0, { status: "3:8" });
}, 1);
