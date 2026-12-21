// tags/make.marko
const $setup$2 = [[]];
_shells({ b: "b," });
var make_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "xc", input.title, !_server_guard($scope0_reason, 0));
	const $return = { go: _bind_resume(function() {
		document.getElementById("out").textContent = "v:" + input.title;
	}, "b0", $scope0_id) };
	_scope($scope0_id, { c: input.title });
	return $return;
});

// tags/user.marko
const $template = "<button class=call>call</button><pre></pre>";
const $walks = " b b";
const $setup$1 = [[]];
_shells({ c: "c; b ;<button class=call>call</button><pre></pre>" });
var user_default = _template("c", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_api_go = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	_html(`<button class=call>call</button>${_el_mark($scope0_id, "a")}<pre></pre>${_el_mark($scope0_id, "b")}`);
	_script($scope0_id, "c0", 1, $fg__input_api_go);
	_scope($scope0_id, { f: input.api?.go }) || $fg__input_api_go && _patch_write($scope0_id, "xf", input.api?.go, !_server_guard($scope0_reason, 0));
});

// template.marko
const $setup = [
	[],
	[],
	["a>", $setup$2],
	["c>", $setup$1]
];
_shells({ a: [$setup, `;${((_w0, _w1) => `0${_w0}&b/${_w1}&`)("", $walks)};${((_w0, _w1) => `<output id=out></output>${_w0}${_w1}`)("", $template)}`] });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_title = _unfilled_if($scope0_reason, 0), $uf__input_title = _updates_from($scope0_reason, 0);
	const $scope0_id = _scope_id();
	_html("<output id=out></output>");
	_set_scope_reason($uf__input_title << 1);
	const $childScope = _peek_scope_id($scope0_id, "a", 0, $ui__input_title && 1);
	let api = make_default({ title: input.title });
	$ui__input_title && _var($scope0_id, "b", $childScope, "a0");
	_patch_child_end();
	_set_scope_reason($uf__input_title << 1);
	const $childScope2 = _peek_scope_id($scope0_id, "c", 1);
	user_default({ api });
	_patch_child_end();
	_scope($scope0_id, {
		a: _existing_scope($childScope),
		c: _existing_scope($childScope2)
	});
}, 1);
