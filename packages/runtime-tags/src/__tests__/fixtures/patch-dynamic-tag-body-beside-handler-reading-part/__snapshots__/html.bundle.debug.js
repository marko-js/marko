// tags/wide.marko
const $template$2 = "<main class=wide><!></main>";
const $walks$2 = "D%l";
const $setup$2 = [[]];
_shells({ "__tests__/tags/wide.marko": "__tests__/tags/wide.marko;D%;<main class=wide><!></main>" });
var wide_default = _template("__tests__/tags/wide.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html("<main class=wide>");
	_dynamic_tag($scope0_id, "#text/0", input.content, {}, 2, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0);
	_html("</main>");
	_scope($scope0_id, {}, "__tests__/tags/wide.marko", 0);
});

// tags/badge.marko
const $template$1 = "<i> </i>";
const $walks$1 = "D l";
const $setup$1 = [[]];
_shells({ "__tests__/tags/badge.marko": "__tests__/tags/badge.marko;D ;<i> </i>" });
var badge_default = _template("__tests__/tags/badge.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<i>${_text_mark($scope0_id, "#text/0", input.user.name, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</i>`);
	_scope($scope0_id, {}, "__tests__/tags/badge.marko", 0);
});

// template.marko
const $template = "<!><!><button> </button>";
const $walks = "b%b D l";
const $setup = [[], ["__tests__/template.marko/effect#1"]];
_shells({
	"__tests__/template.marko/content#2": [[
		[],
		[],
		["#childScope/0>", $setup$1],
		["#childScope/1>", $setup$1],
		["#childScope/2>", $setup$1],
		["#childScope/3>", $setup$1]
	]],
	"__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko/effect#1;b%b D ;<!><!><button> </button>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_user = _client_guard($scope0_reason, 2), $cg__input_owner = _client_guard($scope0_reason, 3), $cg__input_editor = _client_guard($scope0_reason, 4), $cg__input_author = _client_guard($scope0_reason, 5), $ui__input_wide = _unfilled_if($scope0_reason, 1), $wi__input_wide = _write_if($scope0_reason, 1), $sg__input_author = _server_guard($scope0_reason, 5), $fg__input_author = _filled_guard($scope0_reason, 5), $sg__input_owner = _server_guard($scope0_reason, 3), $fg__input_owner = _filled_guard($scope0_reason, 3), $sg__input_editor = _server_guard($scope0_reason, 4), $fg__input_editor = _filled_guard($scope0_reason, 4);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $input_user__closures = new Set();
	const $input_owner__closures = new Set();
	const $input_editor__closures = new Set();
	const $input_author__closures = new Set();
	_dynamic_tag($scope0_id, "#text/0", _client_renders($scope0_reason, 1) ? 0 : input.wide ? wide_default : "main", {}, 34, _content_resume("__tests__/template.marko/content#2", () => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason();
		_set_scope_reason(_updates_from($scope0_reason, 2) << 1);
		const $childScope = _peek_scope_id($scope1_id, "#childScope/0", 0);
		badge_default({ user: input.user });
		_patch_child_end();
		_set_scope_reason(_updates_from($scope0_reason, 3) << 1);
		const $childScope2 = _peek_scope_id($scope1_id, "#childScope/1", 1);
		badge_default({ user: input.owner });
		_patch_child_end();
		_set_scope_reason(_updates_from($scope0_reason, 4) << 1);
		const $childScope3 = _peek_scope_id($scope1_id, "#childScope/2", 2);
		badge_default({ user: input.editor });
		_patch_child_end();
		_set_scope_reason(_updates_from($scope0_reason, 5) << 1);
		const $childScope4 = _peek_scope_id($scope1_id, "#childScope/3", 3);
		badge_default({ user: input.author });
		_patch_child_end();
		_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope1_id, "__tests__/template.marko/subscribe/input_user#3", $cg__input_user);
		_unfilled_if($scope0_reason, 3) && _patch_subscribe($scope1_id, "__tests__/template.marko/subscribe/input_owner#4", $cg__input_owner);
		_unfilled_if($scope0_reason, 4) && _patch_subscribe($scope1_id, "__tests__/template.marko/subscribe/input_editor#5", $cg__input_editor);
		_unfilled_if($scope0_reason, 5) && _patch_subscribe($scope1_id, "__tests__/template.marko/subscribe/input_author#6", $cg__input_author);
		_subscribe(_unfilled_if($scope0_reason, 5) && $input_author__closures, _subscribe(_unfilled_if($scope0_reason, 4) && $input_editor__closures, _subscribe(_unfilled_if($scope0_reason, 3) && $input_owner__closures, _subscribe(_unfilled_if($scope0_reason, 2) && $input_user__closures, _scope($scope1_id, {
			_: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id),
			"#childScope/0": _existing_scope($childScope),
			"#childScope/1": _existing_scope($childScope2),
			"#childScope/2": _existing_scope($childScope3),
			"#childScope/3": _existing_scope($childScope4)
		}, "__tests__/template.marko", "2:4"), $cg__input_user && "__tests__/template.marko/subscribe/input_user#3", 0), $cg__input_owner && "__tests__/template.marko/subscribe/input_owner#4", 0), $cg__input_editor && "__tests__/template.marko/subscribe/input_editor#5", 0), $cg__input_author && "__tests__/template.marko/subscribe/input_author#6", 0);
		_resume_branch($scope1_id);
	}, $scope0_id, ($scope) => [$scope && ($scope0_page || (_filled_guard($scope0_reason, 2) && _patch_write($scope0_id, "PatchMarkedWrite:input_user", input.user) && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_user#7", "input_user"), _filled_guard($scope0_reason, 3) && _patch_write($scope0_id, "PatchMarkedWrite:input_owner", input.owner) && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_owner#8", "input_owner"), _filled_guard($scope0_reason, 4) && _patch_write($scope0_id, "PatchMarkedWrite:input_editor", input.editor) && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_editor#9", "input_editor"), _filled_guard($scope0_reason, 5) && _patch_write($scope0_id, "PatchMarkedWrite:input_author", input.author) && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_author#10", "input_author")), {
		input_author: input.author,
		input_editor: input.editor,
		input_owner: input.owner,
		input_user: input.user
	})]), 0, _write_guard($scope0_reason, 1), $scope0_reason, 1);
	const owner = input.owner;
	const { name: editor } = input.editor;
	const author = input.author;
	$fg__input_author && _patch_write($scope0_id, "PatchMarkedWrite:author_name", author?.name, !$sg__input_author);
	const readAuthor = _bind_resume(function() {
		return author.name;
	}, "__tests__/template.marko/fn/$readAuthor#0", $scope0_id);
	let shown = "";
	_html(`<button>${_text_mark($scope0_id, "#text/2", shown, 1, 0, 0)}</button>${_el_mark($scope0_id, "#button/1")}`);
	_script($scope0_id, "__tests__/template.marko/effect#1");
	_scope($scope0_id, {
		input_user: $wi__input_wide && ($ui__input_wide || _unfilled_if($scope0_reason, 2)) && input.user,
		input_owner: $wi__input_wide && ($ui__input_wide || _unfilled_if($scope0_reason, 3)) && input.owner,
		input_editor: $wi__input_wide && ($ui__input_wide || _unfilled_if($scope0_reason, 4)) && input.editor,
		input_author: $wi__input_wide && ($ui__input_wide || _unfilled_if($scope0_reason, 5)) && input.author,
		input_user_name: input.user?.name,
		owner_name: owner?.name,
		editor,
		author_name: author?.name,
		readAuthor,
		"ClosureScopes:input_user/19": _write_if($scope0_reason, 2) && $input_user__closures,
		"ClosureScopes:input_owner/20": _write_if($scope0_reason, 3) && $input_owner__closures,
		"ClosureScopes:input_editor/21": _write_if($scope0_reason, 4) && $input_editor__closures,
		"ClosureScopes:input_author/22": _write_if($scope0_reason, 5) && $input_author__closures
	}, "__tests__/template.marko", 0, {
		input_user: ["input.user"],
		input_owner: ["input.owner"],
		input_editor: ["input.editor"],
		input_author: ["input.author"],
		input_user_name: ["input.user.name"],
		owner_name: ["owner.name", "8:8"],
		editor: "9:16",
		author_name: ["author.name", "10:8"],
		readAuthor: "11:8"
	}) || (_filled_guard($scope0_reason, 2) && $ui__input_wide && _patch_write($scope0_id, "PatchMarkedWrite:input_user", input.user, !_server_guard($scope0_reason, 2)) && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_user#7", "input_user"), $fg__input_owner && $ui__input_wide && _patch_write($scope0_id, "PatchMarkedWrite:input_owner", input.owner, !$sg__input_owner) && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_owner#8", "input_owner"), $fg__input_editor && $ui__input_wide && _patch_write($scope0_id, "PatchMarkedWrite:input_editor", input.editor, !$sg__input_editor) && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_editor#9", "input_editor"), $fg__input_author && $ui__input_wide && _patch_write($scope0_id, "PatchMarkedWrite:input_author", input.author, !$sg__input_author) && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_author#10", "input_author"), _filled_guard($scope0_reason, 6) && _patch_write($scope0_id, "PatchMarkedWrite:input_user_name", input.user?.name, !_server_guard($scope0_reason, 6)), $fg__input_owner && _patch_write($scope0_id, "PatchMarkedWrite:owner_name", owner?.name, !$sg__input_owner), $fg__input_editor && _patch_write($scope0_id, "PatchMarkedWrite:editor", editor, !$sg__input_editor), $fg__input_author && _patch_write($scope0_id, "PatchMarkedWrite:readAuthor", readAuthor, !$sg__input_author));
}, 1);
