// tags/counter/index.marko
const $template = "<!><!><!>";
const $setup$1 = [[]];
_shells({
	b: "b;b%;<!><!><!>",
	b3: "b3 !b0;Db%l ;<span>Seen <!></span><button>+</button>"
});
var counter_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_show = _unfilled_if($scope0_reason, 0), $fg__input_onCount = _filled_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			let count = 0;
			_html(`<span>Seen ${_text_mark($scope1_id, "a", count, 2)}</span><button>+</button>${_el_mark($scope1_id, "b")}`);
			_script($scope1_id, "b0");
			_client_guard($scope0_reason, 1) && _patch_render($scope1_id, "b1");
			const $countChange = input.onCount || void 0;
			_patch_let($scope1_id, "b2", count, $countChange, 0, 0);
			_patch_bind($scope1_id, "wd", $countChange);
			_scope($scope1_id, {
				c: count,
				_: _write_if($scope0_reason, 1) && _scope_with_id($scope0_id),
				d: $countChange
			});
			return 0;
		}
	}, $scope0_id, "a", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["b3"], $scope0_reason, 0);
	$fg__input_onCount && _client_guard($scope0_reason, 0) && _patch_render($scope0_id, "b1", "e");
	_scope($scope0_id, { e: _write_if($scope0_reason, 0) && ($ui__input_show || _unfilled_if($scope0_reason, 1)) && input.onCount }) || $fg__input_onCount && $ui__input_show && _patch_write($scope0_id, "xe", input.onCount, !_server_guard($scope0_reason, 1));
});

// template.marko
const $setup = [
	[],
	[],
	["d>", $setup$1],
	["e>", $setup$1]
];
_shells({ a: [$setup, `;${((_w0, _w1) => `E lDb%c%l/${_w0}&/${_w1}&l`)("b%c", "b%c")};${((_w0, _w1) => `<main><h1> </h1><p>First <!> Second <!></p>${_w0}${_w1}</main>`)($template, $template)}`] });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_show = _updates_from($scope0_reason, 1);
	const $scope0_id = _scope_id();
	let first = 0;
	let second = 0;
	_html(`<main><h1>${_text_mark($scope0_id, "a", input.title, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</h1><p>First ${_text_mark($scope0_id, "b", first, 2, 0, 0)} Second ${_text_mark($scope0_id, "c", second, 2, 0, 0)}</p>`);
	_set_scope_reason($uf__input_show << 1);
	const $childScope = _peek_scope_id($scope0_id, "d", 0);
	counter_default({
		show: input.show,
		onCount: _resume_scoped(function(next) {
			first = next;
		}, "a0", $scope0_id)
	});
	_patch_child_end();
	_set_scope_reason($uf__input_show << 1);
	const $childScope2 = _peek_scope_id($scope0_id, "e", 1);
	counter_default({
		show: input.show,
		onCount: _resume_scoped(function(next) {
			second = next * 2;
		}, "a1", $scope0_id)
	});
	_patch_child_end();
	_html("</main>");
	_scope($scope0_id, {
		d: _existing_scope($childScope),
		e: _existing_scope($childScope2)
	});
}, 1);
