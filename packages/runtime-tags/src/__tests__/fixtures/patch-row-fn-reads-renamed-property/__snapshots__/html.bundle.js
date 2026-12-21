// tags/card.marko
const $template = "<button class=open>open</button><!><!>";
const $walks = " b%c";
const $setup = [[], ["b0"]];
_shells({ b: "b !b0; b%;<button class=open>open</button><!><!>" });
var card_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_content = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let open = false;
	_html(`<button class=open>open</button>${_el_mark($scope0_id, "a")}`);
	_if(() => {}, $scope0_id, "b");
	_script($scope0_id, "b0");
	$fg__input_content && _patch_render($scope0_id, "b2", "e");
	_patch_let($scope0_id, "b1", open);
	_scope($scope0_id, {
		e: input.content,
		f: open
	}) || $fg__input_content && _patch_write($scope0_id, "xe", input.content, !_server_guard($scope0_reason, 0));
});

// template.marko
_shells({
	a: "a;b%bD ;<!><!><p> </p>",
	a4: [[
		[],
		["a1"],
		["a>", $setup]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}& b`)($walks)};${/*@__PURE__*/ ((_w0) => `${_w0}<button class=select>select</button>`)($template)}`]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_users = _write_guard($scope0_reason, 0), $sg__input_users = _server_guard($scope0_reason, 0), $wi__input_users = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let selected = "";
	_for_of(input.users, (user) => {
		const $scope1_id = _scope_id(), $fg__input_users = _filled_guard($scope0_reason, 0);
		const $for_content__greet__closures = /* @__PURE__ */ new Set();
		$fg__input_users && _patch_write($scope1_id, "xe", user.name, !$sg__input_users);
		const greet = _bind_resume(() => `Hi ${user.name}`, "a0", $scope1_id);
		$fg__input_users && _patch_write($scope1_id, "xf", greet, !$sg__input_users) && _patch_subscribers($scope1_id, "a5", "f");
		_set_scope_reason(0);
		const $childScope = _peek_scope_id($scope1_id, "a", 0);
		card_default({ content: _content_resume("a2", () => {
			_scope_reason();
			const $scope2_id = _scope_id();
			_html(`<i>${_text_mark($scope2_id, "a", greet(), $wg__input_users)}</i>`);
			_client_guard($scope0_reason, 0) && _patch_render($scope2_id, "a3");
			_subscribe($wi__input_users && $for_content__greet__closures, _scope($scope2_id, { _: _scope_with_id($scope1_id) }), "a3", $wg__input_users);
		}, $scope1_id) });
		_patch_child_end();
		_html(`<button class=select>select</button>${_el_mark($scope1_id, "b")}`);
		_script($scope1_id, "a1");
		_scope($scope1_id, {
			e: user.name,
			f: greet,
			_: _scope_with_id($scope0_id),
			g: $wi__input_users && $for_content__greet__closures,
			a: _existing_scope($childScope)
		});
	}, "id", $scope0_id, "a", 1, 1, 1, 0, 0, "a4", $scope0_reason, 0);
	_html(`<p>${_text_mark($scope0_id, "b", selected, 1, 0, 0)}</p>`);
	_scope($scope0_id, {});
}, 1);
