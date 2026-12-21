// template.marko
const $template = "<main><p> </p><button>+</button></main>";
const $walks = " E l l";
const $setup = [[], ["__tests__/template.marko/effect#0"]];
_shells({ "__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko/effect#0; E l ;<main><p> </p><button>+</button></main>" });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_value = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let count = 0;
	const uid = _id("uid");
	console.log(input.title);
	_html(`<main${_attr("data-id", uid, $scope0_id, "#main/0", 0, 0)}><p>${_text_mark($scope0_id, "#text/1", count)}</p><button>+</button>${_el_mark($scope0_id, "#button/2")}</main>`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_script($scope0_id, "__tests__/template.marko/effect/input_value+count#1", 1, 0, $fg__input_value && "input_value", !_client_guard($scope0_reason, 0) && "__tests__/template.marko/setup/input_value+count#3");
	_patch_let($scope0_id, "__tests__/template.marko/fill/count#2", count);
	_scope($scope0_id, {
		input_value: input.value,
		count
	}, "__tests__/template.marko", 0, {
		input_value: ["input.value"],
		count: "1:6"
	}) || $fg__input_value && _patch_write($scope0_id, "PatchMarkedWrite:input_value", input.value, !_server_guard($scope0_reason, 0));
}, 1);
