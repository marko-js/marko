// child.marko
const $template$1 = "<a href=/next>next</a><p> </p>";
const $walks$1 = " bD l";
const $setup$1 = [[], ["__tests__/child.marko_0"]];
_shells({ "__tests__/child.marko": "__tests__/child.marko !__tests__/child.marko_0; bD ;<a href=/next>next</a><p> </p>" });
var child_default = _template("__tests__/child.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let status = input.status;
	_html(`<a href=/next>next</a>${_el_mark($scope0_id, "#a/0")}<p>${_text_mark($scope0_id, "#text/1", status)}</p>`);
	_script($scope0_id, "__tests__/child.marko_0");
	_patch_let($scope0_id, "__tests__/child.marko_0_status#5/fill", status, 1, $scope0_reason, 0);
	_scope($scope0_id, { status }, "__tests__/child.marko", 0, { status: "1:8" });
});

// template.marko
const $template = "<button>open</button><!><!>";
const $walks = " b%c";
const $Child_withLoadAssets = withLoadAssets(() => child_default, "__tests__/child.marko", flush, "ready:__tests__/child.marko");
const $setup = [[], ["__tests__/template.marko_0"]];
_shells({ "__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko_0; b%;<button>open</button><!><!>" });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_status = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let open = false;
	_html(`<button>open</button>${_el_mark($scope0_id, "#button/0")}`);
	_if(() => {
		if (open) {
			const $scope1_id = _scope_id();
			_set_scope_reason(_updates_from($scope0_reason, 0) << 1);
			const $childScope = _peek_scope_id($scope1_id, "#childScope/1", 0);
			$Child_withLoadAssets({ status: input.status });
			_patch_child_end();
			_client_guard($scope0_reason, 0) && _patch_render($scope1_id, "__tests__/template.marko_1_input_status#0:4/setup");
			_scope($scope1_id, { "#childScope/1": _write_if($scope0_reason, 0) && _existing_scope($childScope) }, "__tests__/template.marko", "4:2");
			return 0;
		}
	}, $scope0_id, "#text/1");
	_script($scope0_id, "__tests__/template.marko_0");
	$fg__input_status && _patch_render($scope0_id, "__tests__/template.marko_1_input_status#0:4/setup", "input_status");
	_patch_let($scope0_id, "__tests__/template.marko_0_open#5/fill", open);
	_scope($scope0_id, { input_status: input.status }, "__tests__/template.marko", 0, { input_status: ["input.status"] }) || $fg__input_status && _patch_write($scope0_id, "PatchMarkedWrite:input_status", input.status, !_server_guard($scope0_reason, 0));
}, 1);
