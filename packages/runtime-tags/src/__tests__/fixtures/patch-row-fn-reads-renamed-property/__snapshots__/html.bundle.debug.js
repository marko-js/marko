// tags/card.marko
const $template$1 = "<button class=open>open</button><!><!>";
const $walks$1 = " b%c";
const $setup$1 = [[], ["__tests__/tags/card.marko/effect#0"]];
_shells({ "__tests__/tags/card.marko": "__tests__/tags/card.marko !__tests__/tags/card.marko/effect#0; b%;<button class=open>open</button><!><!>" });
var card_default = _template("__tests__/tags/card.marko", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_content = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let open = false;
	_html(`<button class=open>open</button>${_el_mark($scope0_id, "#button/0")}`);
	_if(() => {
		if (open) {
			const $scope1_id = _scope_id();
			_dynamic_tag($scope1_id, "#text/0", input.content, {}, 0, 0, 0, _write_guard($scope0_reason, 0));
			_client_guard($scope0_reason, 0) && _patch_render($scope1_id, "__tests__/tags/card.marko/setup/input_content#2");
			_scope($scope1_id, {}, "__tests__/tags/card.marko", "3:2");
			return 0;
		}
	}, $scope0_id, "#text/1");
	_script($scope0_id, "__tests__/tags/card.marko/effect#0");
	$fg__input_content && _patch_render($scope0_id, "__tests__/tags/card.marko/setup/input_content#2", "input_content");
	_patch_let($scope0_id, "__tests__/tags/card.marko/fill/open#1", open);
	_scope($scope0_id, {
		input_content: input.content,
		open
	}, "__tests__/tags/card.marko", 0, {
		input_content: ["input.content"],
		open: "1:6"
	}) || $fg__input_content && _patch_write($scope0_id, "PatchMarkedWrite:input_content", input.content, !_server_guard($scope0_reason, 0));
});

// template.marko
const $template = "<!><!><p> </p>";
const $walks = "b%bD l";
const $setup = [[]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko;b%bD ;<!><!><p> </p>",
	"__tests__/template.marko/shell#4": [[
		[],
		["__tests__/template.marko/effect#1"],
		["#childScope/0>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}& b`)($walks$1)};${/*@__PURE__*/ ((_w0) => `${_w0}<button class=select>select</button>`)($template$1)}`]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_users = _write_guard($scope0_reason, 0), $sg__input_users = _server_guard($scope0_reason, 0), $wi__input_users = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let selected = "";
	_for_of(input.users, (user) => {
		const $scope1_id = _scope_id(), $fg__input_users = _filled_guard($scope0_reason, 0);
		const $for_content__greet__closures = new Set();
		$fg__input_users && _patch_write($scope1_id, "PatchMarkedWrite:user_name", user.name, !$sg__input_users);
		const greet = _bind_resume(() => `Hi ${user.name}`, "__tests__/template.marko/fn/$greet#0", $scope1_id);
		$fg__input_users && _patch_write($scope1_id, "PatchMarkedWrite:greet", greet, !$sg__input_users) && _patch_subscribers($scope1_id, "__tests__/template.marko/subscribers/greet#5", "greet");
		_set_scope_reason(0);
		const $childScope = _peek_scope_id($scope1_id, "#childScope/0", 0);
		card_default({ content: _content_resume("__tests__/template.marko/content#2", () => {
			const $scope2_reason = _scope_reason();
			const $scope2_id = _scope_id();
			_html(`<i>${_text_mark($scope2_id, "#text/0", greet(), $wg__input_users)}</i>`);
			_client_guard($scope0_reason, 0) && _patch_render($scope2_id, "__tests__/template.marko/subscribe/greet#3");
			_subscribe($wi__input_users && $for_content__greet__closures, _scope($scope2_id, { _: _scope_with_id($scope1_id) }, "__tests__/template.marko", "6:4"), "__tests__/template.marko/subscribe/greet#3", $wg__input_users);
		}, $scope1_id) });
		_patch_child_end();
		_html(`<button class=select>select</button>${_el_mark($scope1_id, "#button/1")}`);
		_script($scope1_id, "__tests__/template.marko/effect#1");
		_scope($scope1_id, {
			user_name: user.name,
			greet,
			_: _scope_with_id($scope0_id),
			"ClosureScopes:greet/6": $wi__input_users && $for_content__greet__closures,
			"#childScope/0": _existing_scope($childScope)
		}, "__tests__/template.marko", "3:2", {
			user_name: ["user.name", "3:6"],
			greet: "5:10"
		});
	}, "id", $scope0_id, "#text/0", 1, 1, 1, 0, 0, "__tests__/template.marko/shell#4", $scope0_reason, 0);
	_html(`<p>${_text_mark($scope0_id, "#text/1", selected, 1, 0, 0)}</p>`);
	_scope($scope0_id, {}, "__tests__/template.marko", 0);
}, 1);
