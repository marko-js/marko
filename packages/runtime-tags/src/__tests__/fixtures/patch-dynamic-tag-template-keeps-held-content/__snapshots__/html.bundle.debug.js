// tags/keep.marko
const $template$2 = "<button>toggle</button><!><!>";
const $walks$2 = " b%c";
const $setup$2 = [[], ["__tests__/tags/keep.marko/effect#0"]];
_shells({ "__tests__/tags/keep.marko": "__tests__/tags/keep.marko !__tests__/tags/keep.marko/effect#0; b%;<button>toggle</button><!><!>" });
var keep_default = _template("__tests__/tags/keep.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_list = _write_guard($scope0_reason, 1), $wg__input_map = _write_guard($scope0_reason, 2), $wg__input_set = _write_guard($scope0_reason, 3), $wg__input_bare = _write_guard($scope0_reason, 4), $wg__input_got = _write_guard($scope0_reason, 5), $wg__input_item = _write_guard($scope0_reason, 6), $fg__input_list = _filled_guard($scope0_reason, 1), $fg__input_map = _filled_guard($scope0_reason, 2), $fg__input_set = _filled_guard($scope0_reason, 3), $fg__input_bare = _filled_guard($scope0_reason, 4), $fg__input_got = _filled_guard($scope0_reason, 5), $fg__input_item = _filled_guard($scope0_reason, 6);
	const $scope0_id = _scope_id();
	let open = false;
	_html(`<button>toggle</button>${_el_mark($scope0_id, "#button/0")}`);
	_if(() => {
		if (open) {
			const $scope1_id = _scope_id();
			_for_of(input.list, (body) => {
				const $scope2_id = _scope_id();
				_dynamic_tag($scope2_id, "#text/0", _client_renders($scope0_reason, 1) ? 0 : body, {}, 0, 0, 0, $wg__input_list);
				_write_if($scope0_reason, 1) && _scope($scope2_id, {}, "__tests__/tags/keep.marko", "4:4");
			}, 0, $scope1_id, "#text/0", $wg__input_list, $wg__input_list);
			_for_of(input.map, ([key, body]) => {
				const $scope3_id = _scope_id(), $cr__input_map = _client_renders($scope0_reason, 2);
				_dynamic_tag($scope3_id, "#text/0", $cr__input_map ? 0 : key, {}, 8, 0, 0, $wg__input_map);
				_dynamic_tag($scope3_id, "#text/1", $cr__input_map ? 0 : body, {}, 16, 0, 0, $wg__input_map);
				_write_if($scope0_reason, 2) && _scope($scope3_id, {}, "__tests__/tags/keep.marko", "5:4");
			}, 0, $scope1_id, "#text/1", $wg__input_map, $wg__input_map);
			_for_of(input.set, (body) => {
				const $scope4_id = _scope_id();
				_dynamic_tag($scope4_id, "#text/0", _client_renders($scope0_reason, 3) ? 0 : body, {}, 24, 0, 0, $wg__input_set);
				_write_if($scope0_reason, 3) && _scope($scope4_id, {}, "__tests__/tags/keep.marko", "6:4");
			}, 0, $scope1_id, "#text/2", $wg__input_set, $wg__input_set);
			_for_in(input.bare, (name, body) => {
				const $scope5_id = _scope_id();
				_dynamic_tag($scope5_id, "#text/0", _client_renders($scope0_reason, 4) ? 0 : body, {}, 32, 0, 0, $wg__input_bare);
				_write_if($scope0_reason, 4) && _scope($scope5_id, {}, "__tests__/tags/keep.marko", "7:4");
			}, 0, $scope1_id, "#text/3", $wg__input_bare, $wg__input_bare);
			_for_in(input.got, (name, body) => {
				const $scope6_id = _scope_id();
				_dynamic_tag($scope6_id, "#text/0", _client_renders($scope0_reason, 5) ? 0 : body, {}, 40, 0, 0, $wg__input_got);
				_write_if($scope0_reason, 5) && _scope($scope6_id, {}, "__tests__/tags/keep.marko", "8:4");
			}, 0, $scope1_id, "#text/4", $wg__input_got, $wg__input_got);
			_for_of(input.item, (item) => {
				const $scope7_id = _scope_id();
				_dynamic_tag($scope7_id, "#text/0", _client_renders($scope0_reason, 6) ? 0 : item, {}, 48, 0, 0, $wg__input_item);
				_write_if($scope0_reason, 6) && _scope($scope7_id, {}, "__tests__/tags/keep.marko", "9:4");
			}, 0, $scope1_id, "#text/5", $wg__input_item, $wg__input_item);
			_client_guard($scope0_reason, 1) && _patch_render($scope1_id, "__tests__/tags/keep.marko/setup/input_list#2");
			_client_guard($scope0_reason, 2) && _patch_render($scope1_id, "__tests__/tags/keep.marko/setup/input_map#3");
			_client_guard($scope0_reason, 3) && _patch_render($scope1_id, "__tests__/tags/keep.marko/setup/input_set#4");
			_client_guard($scope0_reason, 4) && _patch_render($scope1_id, "__tests__/tags/keep.marko/setup/input_bare#5");
			_client_guard($scope0_reason, 5) && _patch_render($scope1_id, "__tests__/tags/keep.marko/setup/input_got#6");
			_client_guard($scope0_reason, 6) && _patch_render($scope1_id, "__tests__/tags/keep.marko/setup/input_item#7");
			_scope($scope1_id, {}, "__tests__/tags/keep.marko", "3:2");
			return 0;
		}
	}, $scope0_id, "#text/1");
	_script($scope0_id, "__tests__/tags/keep.marko/effect#0");
	$fg__input_list && _patch_render($scope0_id, "__tests__/tags/keep.marko/setup/input_list#2", "input_list");
	$fg__input_map && _patch_render($scope0_id, "__tests__/tags/keep.marko/setup/input_map#3", "input_map");
	$fg__input_set && _patch_render($scope0_id, "__tests__/tags/keep.marko/setup/input_set#4", "input_set");
	$fg__input_bare && _patch_render($scope0_id, "__tests__/tags/keep.marko/setup/input_bare#5", "input_bare");
	$fg__input_got && _patch_render($scope0_id, "__tests__/tags/keep.marko/setup/input_got#6", "input_got");
	$fg__input_item && _patch_render($scope0_id, "__tests__/tags/keep.marko/setup/input_item#7", "input_item");
	_patch_let($scope0_id, "__tests__/tags/keep.marko/fill/open#1", open);
	_scope($scope0_id, {
		input_list: input.list,
		input_map: input.map,
		input_set: input.set,
		input_bare: input.bare,
		input_got: input.got,
		input_item: input.item,
		open
	}, "__tests__/tags/keep.marko", 0, {
		input_list: ["input.list"],
		input_map: ["input.map"],
		input_set: ["input.set"],
		input_bare: ["input.bare"],
		input_got: ["input.got"],
		input_item: ["input.item"],
		open: "1:6"
	}) || ($fg__input_list && _patch_write($scope0_id, "PatchMarkedWrite:input_list", input.list, !_server_guard($scope0_reason, 1)), $fg__input_map && _patch_write($scope0_id, "PatchMarkedWrite:input_map", input.map, !_server_guard($scope0_reason, 2)), $fg__input_set && _patch_write($scope0_id, "PatchMarkedWrite:input_set", input.set, !_server_guard($scope0_reason, 3)), $fg__input_bare && _patch_write($scope0_id, "PatchMarkedWrite:input_bare", input.bare, !_server_guard($scope0_reason, 4)), $fg__input_got && _patch_write($scope0_id, "PatchMarkedWrite:input_got", input.got, !_server_guard($scope0_reason, 5)), $fg__input_item && _patch_write($scope0_id, "PatchMarkedWrite:input_item", input.item, !_server_guard($scope0_reason, 6)));
});

// tags/wrap.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $setup$1 = [[]];
_shells({
	"__tests__/tags/wrap.marko/content#14": "__tests__/tags/wrap.marko/content#14;D ;<b> </b>",
	"__tests__/tags/wrap.marko/content#12": "__tests__/tags/wrap.marko/content#12;D ;<b> </b>",
	"__tests__/tags/wrap.marko/content#10": "__tests__/tags/wrap.marko/content#10;D ;<b> </b>",
	"__tests__/tags/wrap.marko/content#8": "__tests__/tags/wrap.marko/content#8;D ;<b> </b>",
	"__tests__/tags/wrap.marko/content#6": "__tests__/tags/wrap.marko/content#6;D ;<b> </b>",
	"__tests__/tags/wrap.marko/content#4": "__tests__/tags/wrap.marko/content#4;D ;<b> </b>",
	"__tests__/tags/wrap.marko/content#2": "__tests__/tags/wrap.marko/content#2;D ;<b> </b>",
	"__tests__/tags/wrap.marko/content#0": "__tests__/tags/wrap.marko/content#0;D ;<b> </b>",
	"__tests__/tags/wrap.marko": "__tests__/tags/wrap.marko;b%;<!><!><!>"
});
var wrap_default = _template("__tests__/tags/wrap.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_listed = _client_guard($scope0_reason, 9), $wg__input_listed = _write_guard($scope0_reason, 9), $cg__input_mapped = _client_guard($scope0_reason, 10), $wg__input_mapped = _write_guard($scope0_reason, 10), $cg__input_key = _client_guard($scope0_reason, 11), $wg__input_key = _write_guard($scope0_reason, 11), $cg__input_unique = _client_guard($scope0_reason, 12), $wg__input_unique = _write_guard($scope0_reason, 12), $cg__input_bare = _client_guard($scope0_reason, 13), $wg__input_bare = _write_guard($scope0_reason, 13), $cg__input_got = _client_guard($scope0_reason, 14), $wg__input_got = _write_guard($scope0_reason, 14), $cg__input_first = _client_guard($scope0_reason, 16), $wg__input_first = _write_guard($scope0_reason, 16), $cg__input_second = _client_guard($scope0_reason, 17), $wg__input_second = _write_guard($scope0_reason, 17), $ui__input_as = _unfilled_if($scope0_reason, 15), $wi__input_as = _write_if($scope0_reason, 15);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $input_listed__closures = new Set();
	const $input_mapped__closures = new Set();
	const $input_key__closures = new Set();
	const $input_unique__closures = new Set();
	const $input_bare__closures = new Set();
	const $input_got__closures = new Set();
	const $input_first__closures = new Set();
	const $input_second__closures = new Set();
	const Listed = { content: _content_resume("__tests__/tags/wrap.marko/content#0", () => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason();
		_html(`<b>${_text_mark($scope1_id, "#text/0", input.listed, $wg__input_listed, $scope0_reason, 9)}</b>`);
		_unfilled_if($scope0_reason, 9) && _patch_subscribe($scope1_id, "__tests__/tags/wrap.marko/subscribe/input_listed#1", $cg__input_listed);
		_subscribe(_unfilled_if($scope0_reason, 9) && $input_listed__closures, _scope($scope1_id, { _: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id) }, "__tests__/tags/wrap.marko", "1:2"), $cg__input_listed && "__tests__/tags/wrap.marko/subscribe/input_listed#1", $wg__input_listed);
		$wg__input_listed || _resume_branch($scope1_id);
	}, $scope0_id, ($scope) => [$scope && ($scope0_page || _filled_guard($scope0_reason, 9) && _patch_write($scope0_id, "PatchMarkedWrite:input_listed", input.listed) && _patch_subscribers($scope0_id, "__tests__/tags/wrap.marko/subscribers/input_listed#17", "input_listed"), { input_listed: input.listed })]) };
	const Mapped = { content: _content_resume("__tests__/tags/wrap.marko/content#2", () => {
		const $scope2_id = _scope_id();
		const $scope2_reason = _scope_reason();
		_html(`<b>${_text_mark($scope2_id, "#text/0", input.mapped, $wg__input_mapped, $scope0_reason, 10)}</b>`);
		_unfilled_if($scope0_reason, 10) && _patch_subscribe($scope2_id, "__tests__/tags/wrap.marko/subscribe/input_mapped#3", $cg__input_mapped);
		_subscribe(_unfilled_if($scope0_reason, 10) && $input_mapped__closures, _scope($scope2_id, { _: _write_if($scope0_reason, 1) && _scope_with_id($scope0_id) }, "__tests__/tags/wrap.marko", "2:2"), $cg__input_mapped && "__tests__/tags/wrap.marko/subscribe/input_mapped#3", $wg__input_mapped);
		$wg__input_mapped || _resume_branch($scope2_id);
	}, $scope0_id, ($scope2) => [$scope2 && ($scope0_page || _filled_guard($scope0_reason, 10) && _patch_write($scope0_id, "PatchMarkedWrite:input_mapped", input.mapped) && _patch_subscribers($scope0_id, "__tests__/tags/wrap.marko/subscribers/input_mapped#18", "input_mapped"), { input_mapped: input.mapped })]) };
	const Key = { content: _content_resume("__tests__/tags/wrap.marko/content#4", () => {
		const $scope3_id = _scope_id();
		const $scope3_reason = _scope_reason();
		_html(`<b>${_text_mark($scope3_id, "#text/0", input.key, $wg__input_key, $scope0_reason, 11)}</b>`);
		_unfilled_if($scope0_reason, 11) && _patch_subscribe($scope3_id, "__tests__/tags/wrap.marko/subscribe/input_key#5", $cg__input_key);
		_subscribe(_unfilled_if($scope0_reason, 11) && $input_key__closures, _scope($scope3_id, { _: _write_if($scope0_reason, 2) && _scope_with_id($scope0_id) }, "__tests__/tags/wrap.marko", "3:2"), $cg__input_key && "__tests__/tags/wrap.marko/subscribe/input_key#5", $wg__input_key);
		$wg__input_key || _resume_branch($scope3_id);
	}, $scope0_id, ($scope3) => [$scope3 && ($scope0_page || _filled_guard($scope0_reason, 11) && _patch_write($scope0_id, "PatchMarkedWrite:input_key", input.key) && _patch_subscribers($scope0_id, "__tests__/tags/wrap.marko/subscribers/input_key#19", "input_key"), { input_key: input.key })]) };
	const Unique = { content: _content_resume("__tests__/tags/wrap.marko/content#6", () => {
		const $scope4_id = _scope_id();
		const $scope4_reason = _scope_reason();
		_html(`<b>${_text_mark($scope4_id, "#text/0", input.unique, $wg__input_unique, $scope0_reason, 12)}</b>`);
		_unfilled_if($scope0_reason, 12) && _patch_subscribe($scope4_id, "__tests__/tags/wrap.marko/subscribe/input_unique#7", $cg__input_unique);
		_subscribe(_unfilled_if($scope0_reason, 12) && $input_unique__closures, _scope($scope4_id, { _: _write_if($scope0_reason, 3) && _scope_with_id($scope0_id) }, "__tests__/tags/wrap.marko", "4:2"), $cg__input_unique && "__tests__/tags/wrap.marko/subscribe/input_unique#7", $wg__input_unique);
		$wg__input_unique || _resume_branch($scope4_id);
	}, $scope0_id, ($scope4) => [$scope4 && ($scope0_page || _filled_guard($scope0_reason, 12) && _patch_write($scope0_id, "PatchMarkedWrite:input_unique", input.unique) && _patch_subscribers($scope0_id, "__tests__/tags/wrap.marko/subscribers/input_unique#20", "input_unique"), { input_unique: input.unique })]) };
	const Bare = { content: _content_resume("__tests__/tags/wrap.marko/content#8", () => {
		const $scope5_id = _scope_id();
		const $scope5_reason = _scope_reason();
		_html(`<b>${_text_mark($scope5_id, "#text/0", input.bare, $wg__input_bare, $scope0_reason, 13)}</b>`);
		_unfilled_if($scope0_reason, 13) && _patch_subscribe($scope5_id, "__tests__/tags/wrap.marko/subscribe/input_bare#9", $cg__input_bare);
		_subscribe(_unfilled_if($scope0_reason, 13) && $input_bare__closures, _scope($scope5_id, { _: _write_if($scope0_reason, 4) && _scope_with_id($scope0_id) }, "__tests__/tags/wrap.marko", "5:2"), $cg__input_bare && "__tests__/tags/wrap.marko/subscribe/input_bare#9", $wg__input_bare);
		$wg__input_bare || _resume_branch($scope5_id);
	}, $scope0_id, ($scope5) => [$scope5 && ($scope0_page || _filled_guard($scope0_reason, 13) && _patch_write($scope0_id, "PatchMarkedWrite:input_bare", input.bare) && _patch_subscribers($scope0_id, "__tests__/tags/wrap.marko/subscribers/input_bare#21", "input_bare"), { input_bare: input.bare })]) };
	const Got = { content: _content_resume("__tests__/tags/wrap.marko/content#10", () => {
		const $scope6_id = _scope_id();
		const $scope6_reason = _scope_reason();
		_html(`<b>${_text_mark($scope6_id, "#text/0", input.got, $wg__input_got, $scope0_reason, 14)}</b>`);
		_unfilled_if($scope0_reason, 14) && _patch_subscribe($scope6_id, "__tests__/tags/wrap.marko/subscribe/input_got#11", $cg__input_got);
		_subscribe(_unfilled_if($scope0_reason, 14) && $input_got__closures, _scope($scope6_id, { _: _write_if($scope0_reason, 5) && _scope_with_id($scope0_id) }, "__tests__/tags/wrap.marko", "6:2"), $cg__input_got && "__tests__/tags/wrap.marko/subscribe/input_got#11", $wg__input_got);
		$wg__input_got || _resume_branch($scope6_id);
	}, $scope0_id, ($scope6) => [$scope6 && ($scope0_page || _filled_guard($scope0_reason, 14) && _patch_write($scope0_id, "PatchMarkedWrite:input_got", input.got) && _patch_subscribers($scope0_id, "__tests__/tags/wrap.marko/subscribers/input_got#22", "input_got"), { input_got: input.got })]) };
	_dynamic_tag($scope0_id, "#text/0", _client_renders($scope0_reason, 15) ? 0 : input.as, {
		list: [Listed],
		map: new Map([[Key, Mapped]]),
		set: new Set([Unique]),
		bare: Object.assign(Object.create(null), { body: Bare }),
		got: { get body() {
			return Got;
		} },
		item: attrTags(attrTag({ content: _content_resume("__tests__/tags/wrap.marko/content#12", () => {
			const $scope7_reason = _scope_reason();
			const $scope7_id = _scope_id();
			_html(`<b>${_text_mark($scope7_id, "#text/0", input.first, $wg__input_first, $scope0_reason, 16)}</b>`);
			_unfilled_if($scope0_reason, 16) && _patch_subscribe($scope7_id, "__tests__/tags/wrap.marko/subscribe/input_first#13", $cg__input_first);
			_subscribe(_unfilled_if($scope0_reason, 16) && $input_first__closures, _scope($scope7_id, { _: _write_if($scope0_reason, 6) && _scope_with_id($scope0_id) }, "__tests__/tags/wrap.marko", "18:4"), $cg__input_first && "__tests__/tags/wrap.marko/subscribe/input_first#13", $wg__input_first);
			$wg__input_first || _resume_branch($scope7_id);
		}, $scope0_id, ($scope7) => [$scope7 && ($scope0_page || _filled_guard($scope0_reason, 16) && _patch_write($scope0_id, "PatchMarkedWrite:input_first", input.first) && _patch_subscribers($scope0_id, "__tests__/tags/wrap.marko/subscribers/input_first#23", "input_first"), { input_first: input.first })]) }), { content: _content_resume("__tests__/tags/wrap.marko/content#14", () => {
			const $scope8_reason = _scope_reason();
			const $scope8_id = _scope_id();
			_html(`<b>${_text_mark($scope8_id, "#text/0", input.second, $wg__input_second, $scope0_reason, 17)}</b>`);
			_unfilled_if($scope0_reason, 17) && _patch_subscribe($scope8_id, "__tests__/tags/wrap.marko/subscribe/input_second#15", $cg__input_second);
			_subscribe(_unfilled_if($scope0_reason, 17) && $input_second__closures, _scope($scope8_id, { _: _write_if($scope0_reason, 7) && _scope_with_id($scope0_id) }, "__tests__/tags/wrap.marko", "19:4"), $cg__input_second && "__tests__/tags/wrap.marko/subscribe/input_second#15", $wg__input_second);
			$wg__input_second || _resume_branch($scope8_id);
		}, $scope0_id, ($scope8) => [$scope8 && ($scope0_page || _filled_guard($scope0_reason, 17) && _patch_write($scope0_id, "PatchMarkedWrite:input_second", input.second) && _patch_subscribers($scope0_id, "__tests__/tags/wrap.marko/subscribers/input_second#24", "input_second"), { input_second: input.second })]) })
	}, 1, 0, 0, _write_guard($scope0_reason, 15), $scope0_reason, 15);
	$ui__input_as && _patch_write($scope0_id, "PatchWrite:Listed", Listed, 1);
	$ui__input_as && _patch_write($scope0_id, "PatchWrite:Mapped", Mapped, 1);
	$ui__input_as && _patch_write($scope0_id, "PatchWrite:Key", Key, 1);
	$ui__input_as && _patch_write($scope0_id, "PatchWrite:Unique", Unique, 1);
	$ui__input_as && _patch_write($scope0_id, "PatchWrite:Bare", Bare, 1);
	$ui__input_as && _patch_write($scope0_id, "PatchWrite:Got", Got, 1);
	_client_guard($scope0_reason, 15) && _patch_render($scope0_id, "__tests__/tags/wrap.marko/setup/input_as+Listed+Mapped+Key+Unique+Bare+Got#16");
	_scope($scope0_id, {
		input_listed: $wi__input_as && ($ui__input_as || _unfilled_if($scope0_reason, 9)) && input.listed,
		input_mapped: $wi__input_as && ($ui__input_as || _unfilled_if($scope0_reason, 10)) && input.mapped,
		input_key: $wi__input_as && ($ui__input_as || _unfilled_if($scope0_reason, 11)) && input.key,
		input_unique: $wi__input_as && ($ui__input_as || _unfilled_if($scope0_reason, 12)) && input.unique,
		input_bare: $wi__input_as && ($ui__input_as || _unfilled_if($scope0_reason, 13)) && input.bare,
		input_got: $wi__input_as && ($ui__input_as || _unfilled_if($scope0_reason, 14)) && input.got,
		input_first: $wi__input_as && ($ui__input_as || _unfilled_if($scope0_reason, 16)) && input.first,
		input_second: $wi__input_as && ($ui__input_as || _unfilled_if($scope0_reason, 17)) && input.second,
		Listed: $ui__input_as && Listed,
		Mapped: $ui__input_as && Mapped,
		Key: $ui__input_as && Key,
		Unique: $ui__input_as && Unique,
		Bare: $ui__input_as && Bare,
		Got: $ui__input_as && Got,
		"ClosureScopes:input_listed/19": _write_if($scope0_reason, 9) && $input_listed__closures,
		"ClosureScopes:input_mapped/20": _write_if($scope0_reason, 10) && $input_mapped__closures,
		"ClosureScopes:input_key/21": _write_if($scope0_reason, 11) && $input_key__closures,
		"ClosureScopes:input_unique/22": _write_if($scope0_reason, 12) && $input_unique__closures,
		"ClosureScopes:input_bare/23": _write_if($scope0_reason, 13) && $input_bare__closures,
		"ClosureScopes:input_got/24": _write_if($scope0_reason, 14) && $input_got__closures,
		"ClosureScopes:input_first/25": _write_if($scope0_reason, 16) && $input_first__closures,
		"ClosureScopes:input_second/26": _write_if($scope0_reason, 17) && $input_second__closures
	}, "__tests__/tags/wrap.marko", 0, {
		input_listed: ["input.listed"],
		input_mapped: ["input.mapped"],
		input_key: ["input.key"],
		input_unique: ["input.unique"],
		input_bare: ["input.bare"],
		input_got: ["input.got"],
		input_first: ["input.first"],
		input_second: ["input.second"],
		Listed: "1:9",
		Mapped: "2:9",
		Key: "3:9",
		Unique: "4:9",
		Bare: "5:9",
		Got: "6:9"
	}) || (_filled_guard($scope0_reason, 9) && $ui__input_as && _patch_write($scope0_id, "PatchMarkedWrite:input_listed", input.listed, !_server_guard($scope0_reason, 9)) && _patch_subscribers($scope0_id, "__tests__/tags/wrap.marko/subscribers/input_listed#17", "input_listed"), _filled_guard($scope0_reason, 10) && $ui__input_as && _patch_write($scope0_id, "PatchMarkedWrite:input_mapped", input.mapped, !_server_guard($scope0_reason, 10)) && _patch_subscribers($scope0_id, "__tests__/tags/wrap.marko/subscribers/input_mapped#18", "input_mapped"), _filled_guard($scope0_reason, 11) && $ui__input_as && _patch_write($scope0_id, "PatchMarkedWrite:input_key", input.key, !_server_guard($scope0_reason, 11)) && _patch_subscribers($scope0_id, "__tests__/tags/wrap.marko/subscribers/input_key#19", "input_key"), _filled_guard($scope0_reason, 12) && $ui__input_as && _patch_write($scope0_id, "PatchMarkedWrite:input_unique", input.unique, !_server_guard($scope0_reason, 12)) && _patch_subscribers($scope0_id, "__tests__/tags/wrap.marko/subscribers/input_unique#20", "input_unique"), _filled_guard($scope0_reason, 13) && $ui__input_as && _patch_write($scope0_id, "PatchMarkedWrite:input_bare", input.bare, !_server_guard($scope0_reason, 13)) && _patch_subscribers($scope0_id, "__tests__/tags/wrap.marko/subscribers/input_bare#21", "input_bare"), _filled_guard($scope0_reason, 14) && $ui__input_as && _patch_write($scope0_id, "PatchMarkedWrite:input_got", input.got, !_server_guard($scope0_reason, 14)) && _patch_subscribers($scope0_id, "__tests__/tags/wrap.marko/subscribers/input_got#22", "input_got"), _filled_guard($scope0_reason, 16) && $ui__input_as && _patch_write($scope0_id, "PatchMarkedWrite:input_first", input.first, !_server_guard($scope0_reason, 16)) && _patch_subscribers($scope0_id, "__tests__/tags/wrap.marko/subscribers/input_first#23", "input_first"), _filled_guard($scope0_reason, 17) && $ui__input_as && _patch_write($scope0_id, "PatchMarkedWrite:input_second", input.second, !_server_guard($scope0_reason, 17)) && _patch_subscribers($scope0_id, "__tests__/tags/wrap.marko/subscribers/input_second#24", "input_second"));
});

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c");
const $setup = [
	[],
	[],
	["#childScope/0>", $setup$1]
];
_shells({ "__tests__/template.marko": [$setup, `;${((_w0) => `b/${_w0}&b`)("b%c")};${((_w0) => `<!>${_w0}<!>`)($template$1)}`] });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_listed = _updates_from($scope0_reason, 1), $uf__input_mapped = _updates_from($scope0_reason, 2), $uf__input_key = _updates_from($scope0_reason, 3), $uf__input_unique = _updates_from($scope0_reason, 4), $uf__input_bare = _updates_from($scope0_reason, 5), $uf__input_got = _updates_from($scope0_reason, 6), $uf__input_first = _updates_from($scope0_reason, 7), $uf__input_second = _updates_from($scope0_reason, 8);
	const $scope0_id = _scope_id();
	_set_scope_reason({
		0: $uf__input_listed,
		1: $uf__input_mapped,
		2: $uf__input_key,
		3: $uf__input_unique,
		4: $uf__input_bare,
		5: $uf__input_got,
		6: $uf__input_first,
		7: $uf__input_second,
		8: _updates_from($scope0_reason, 0),
		9: $uf__input_listed,
		10: $uf__input_mapped,
		11: $uf__input_key,
		12: $uf__input_unique,
		13: $uf__input_bare,
		14: $uf__input_got,
		16: $uf__input_first,
		17: $uf__input_second
	});
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	wrap_default({
		...input,
		as: keep_default
	});
	_patch_child_end();
	_scope($scope0_id, { "#childScope/0": _existing_scope($childScope) }, "__tests__/template.marko", 0);
}, 1);
