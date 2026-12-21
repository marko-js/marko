// template.marko
const $template = "<pre id=log></pre><div id=d></div><main><!><button>+</button></main>";
const $walks = "b bD%b l";
const $setup = [[], ["__tests__/template.marko/effect#3"]];
_shells({ "__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko/effect#3;b bD%b ;<pre id=log></pre><div id=d></div><main><!><button>+</button></main>" });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_upper = _unfilled_if($scope0_reason, 0), $fg__input_upper = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const fa = _resume_scoped(() => "a:" + ((el) => el())(_el_read_error).id, "__tests__/template.marko/fn/$fa#0", $scope0_id);
	const fb = _resume_scoped(() => "b:" + ((el) => el())(_el_read_error).id, "__tests__/template.marko/fn/$fb#1", $scope0_id);
	const pick = input.upper ? fa : fb;
	let open = false;
	_html(`<pre id=log></pre><div id=d></div>${_el_mark($scope0_id, "#div/0")}<main>`);
	_if(() => {
		if (open) {
			const $scope1_id = _scope_id();
			_html(`<p>${_text_mark($scope1_id, "#text/0", typeof pick, _write_guard($scope0_reason, 0))}</p>`);
			_client_guard($scope0_reason, 0) && _patch_render($scope1_id, "__tests__/template.marko/setup/pick#6");
			_scope($scope1_id, {}, "__tests__/template.marko", "8:4");
			return 0;
		}
	}, $scope0_id, "#text/1", 1, 1, 0, 0, 1);
	_html(`<button>+</button>${_el_mark($scope0_id, "#button/2")}</main>`);
	_script($scope0_id, "__tests__/template.marko/effect/pick#2", 1, $fg__input_upper);
	_script($scope0_id, "__tests__/template.marko/effect#3");
	$ui__input_upper && _patch_write($scope0_id, "PatchWrite:fa", fa, 1);
	$ui__input_upper && _patch_write($scope0_id, "PatchWrite:fb", fb, 1);
	$fg__input_upper && _patch_render($scope0_id, "__tests__/template.marko/setup/pick#6", "pick");
	_patch_render($scope0_id, "__tests__/template.marko/setup/input_upper+fa+fb#5", 0, $scope0_reason, 0);
	_patch_let($scope0_id, "__tests__/template.marko/fill/open#4", open);
	_scope($scope0_id, {
		fa: $ui__input_upper && fa,
		fb: $ui__input_upper && fb,
		pick,
		open
	}, "__tests__/template.marko", 0, {
		fa: "3:8",
		fb: "4:8",
		pick: "5:8",
		open: "6:6"
	}) || $fg__input_upper && _patch_write($scope0_id, "PatchMarkedWrite:pick", pick, !_server_guard($scope0_reason, 0));
}, 1);
