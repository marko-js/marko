// tags/wide.marko
_shells({ c: "c;D%;<main class=wide><!></main>" });
var wide_default = _template("c", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html("<main class=wide>");
	_dynamic_tag($scope0_id, "a", input.content, {}, 2, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0);
	_html("</main>");
	_scope($scope0_id, {});
});

// tags/badge.marko
const $setup = [[]];
_shells({ b: "b;D ;<i> </i>" });
var badge_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<i>${_text_mark($scope0_id, "a", input.user.name, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</i>`);
	_scope($scope0_id, {});
});

// template.marko
_shells({
	a1: [[
		[],
		[],
		["a>", $setup]
	]],
	a: "a !a0;b%b ;<!><!><button>log</button>"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_user = _client_guard($scope0_reason, 2), $ui__input_wide = _unfilled_if($scope0_reason, 1);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $input_user__closures = /* @__PURE__ */ new Set();
	_dynamic_tag($scope0_id, "a", _client_renders($scope0_reason, 1) ? 0 : input.wide ? wide_default : "main", {}, 10, _content_resume("a1", () => {
		const $scope1_id = _scope_id();
		_scope_reason();
		_set_scope_reason(_updates_from($scope0_reason, 2) << 1);
		const $childScope = _peek_scope_id($scope1_id, "a", 0);
		badge_default({ user: input.user });
		_patch_child_end();
		_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope1_id, "a2", $cg__input_user);
		_subscribe(_unfilled_if($scope0_reason, 2) && $input_user__closures, _scope($scope1_id, {
			_: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id),
			a: _existing_scope($childScope)
		}), $cg__input_user && "a2", 0);
		_resume_branch($scope1_id);
	}, $scope0_id, ($scope) => [$scope && ($scope0_page || _filled_guard($scope0_reason, 2) && _patch_write($scope0_id, "xf", input.user) && _patch_subscribers($scope0_id, "a4", "f"), { f: input.user })]), 0, _write_guard($scope0_reason, 1), $scope0_reason, 1);
	let items = input.items;
	_html(`<button>log</button>${_el_mark($scope0_id, "b")}`);
	_script($scope0_id, "a0");
	_filled_guard($scope0_reason, 3) && _patch_let($scope0_id, "a3", items);
	_scope($scope0_id, {
		f: _write_if($scope0_reason, 1) && ($ui__input_wide || _unfilled_if($scope0_reason, 2)) && input.user,
		h: items,
		i: _write_if($scope0_reason, 2) && $input_user__closures
	}) || _filled_guard($scope0_reason, 2) && $ui__input_wide && _patch_write($scope0_id, "xf", input.user, !_server_guard($scope0_reason, 2)) && _patch_subscribers($scope0_id, "a4", "f");
}, 1);
