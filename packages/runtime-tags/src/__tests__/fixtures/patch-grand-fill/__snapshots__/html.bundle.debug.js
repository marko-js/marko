// tags/card/tags/badge/index.marko
const $template$2 = "<em> </em>";
const $walks$2 = "D l";
const $setup$2 = [[]];
_shells({ "__tests__/tags/card/tags/badge/index.marko": "__tests__/tags/card/tags/badge/index.marko;D ;<em> </em>" });
var badge_default = _template("__tests__/tags/card/tags/badge/index.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<em>${_text_mark($scope0_id, "#text/0", input.text, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</em>`);
	_scope($scope0_id, {}, "__tests__/tags/card/tags/badge/index.marko", 0);
});

// tags/card/index.marko
const $template$1 = /*@__PURE__*/ ((_w0) => `<h3> </h3>${_w0}`)($template$2);
const $walks$1 = /*@__PURE__*/ ((_w0) => `D l/${_w0}&`)("D l");
const $setup$1 = [
	[],
	[],
	["#childScope/1>", $setup$2]
];
_shells({ "__tests__/tags/card/index.marko": [$setup$1, `;${((_w0) => `D l/${_w0}&`)("D l")};${((_w0) => `<h3> </h3>${_w0}`)($template$2)}`] });
var card_default = _template("__tests__/tags/card/index.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<h3>${_text_mark($scope0_id, "#text/0", input.title, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</h3>`);
	_set_scope_reason(_updates_from($scope0_reason, 1) << 1);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/1", 0);
	badge_default({ text: input.subtitle });
	_patch_child_end();
	_scope($scope0_id, { "#childScope/1": _existing_scope($childScope) }, "__tests__/tags/card/index.marko", 0);
});

// template.marko
const $template = "<main><!><button>t</button></main>";
const $walks = "D%b l";
const $setup = [[], ["__tests__/template.marko/effect#0"]];
_shells({ "__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko/effect#0;D%b ;<main><!><button>t</button></main>" });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_title = _filled_guard($scope0_reason, 1), $fg__input_subtitle = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	let show = false;
	_html("<main>");
	_if(() => {
		if (show) {
			const $scope1_id = _scope_id();
			_set_scope_reason(_updates_from($scope0_reason, 1) << 1 | _updates_from($scope0_reason, 2) << 3);
			const $childScope = _peek_scope_id($scope1_id, "#childScope/0", 0);
			card_default({
				title: input.title,
				subtitle: input.subtitle
			});
			_patch_child_end();
			_client_guard($scope0_reason, 1) && _patch_render($scope1_id, "__tests__/template.marko/setup/input_title#2");
			_client_guard($scope0_reason, 2) && _patch_render($scope1_id, "__tests__/template.marko/setup/input_subtitle#3");
			_scope($scope1_id, { "#childScope/0": _write_if($scope0_reason, 0) && _existing_scope($childScope) }, "__tests__/template.marko", "3:4");
			return 0;
		}
	}, $scope0_id, "#text/0");
	_html(`<button>t</button>${_el_mark($scope0_id, "#button/1")}</main>`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	$fg__input_title && _patch_render($scope0_id, "__tests__/template.marko/setup/input_title#2", "input_title");
	$fg__input_subtitle && _patch_render($scope0_id, "__tests__/template.marko/setup/input_subtitle#3", "input_subtitle");
	_patch_let($scope0_id, "__tests__/template.marko/fill/show#1", show);
	_scope($scope0_id, {
		input_title: input.title,
		input_subtitle: input.subtitle,
		show
	}, "__tests__/template.marko", 0, {
		input_title: ["input.title"],
		input_subtitle: ["input.subtitle"],
		show: "1:6"
	}) || ($fg__input_title && _patch_write($scope0_id, "PatchMarkedWrite:input_title", input.title, !_server_guard($scope0_reason, 1)), $fg__input_subtitle && _patch_write($scope0_id, "PatchMarkedWrite:input_subtitle", input.subtitle, !_server_guard($scope0_reason, 2)));
}, 1);
