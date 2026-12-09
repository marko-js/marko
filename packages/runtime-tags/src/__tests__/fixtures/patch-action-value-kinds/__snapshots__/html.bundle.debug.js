// tags/child.marko
const $template$1 = "<button class=child>child</button>";
const $walks$1 = " b";
const $setup$1 = [[], ["__tests__/tags/child.marko_0"]];
_shells({ "__tests__/tags/child.marko": "__tests__/tags/child.marko !__tests__/tags/child.marko_0; ;<button class=child>child</button>" });
var child_default = _template("__tests__/tags/child.marko", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_onDo = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $fromParentFn = input.onDo;
	let [fromParent] = _action($scope0_id, "__tests__/tags/child.marko_0_$pattern#5/action");
	_html(`<button class=child>child</button>${_el_mark($scope0_id, "#button/0")}`);
	_script($scope0_id, "__tests__/tags/child.marko_0");
	$fg__input_onDo && _patch_write($scope0_id, "PatchWrite:fromParent", fromParent, 1);
	_scope($scope0_id, {
		$fromParentFn,
		fromParent
	}, "__tests__/tags/child.marko", 0, {
		$fromParentFn: 0,
		fromParent: "4:10"
	}) || $fg__input_onDo && _patch_write($scope0_id, "PatchMarkedWrite:$fromParentFn", $fromParentFn, !_server_guard($scope0_reason, 0));
});

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<!><!><!><button class=show>show</button>${_w0}<p> </p><button class=const>const</button><button class=picked>picked</button><button class=flip>flip</button>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `b%b%b b/${_w0}&D l b b b`)(" b");
const $setup = [
	[],
	["__tests__/template.marko_0"],
	["#childScope/3>", $setup$1]
];
_shells({
	"__tests__/template.marko": [$setup, `;${((_w0) => `b%b%b b/${_w0}&D l b b b`)(" b")};${((_w0) => `<!><!><!><button class=show>show</button>${_w0}<p> </p><button class=const>const</button><button class=picked>picked</button><button class=flip>flip</button>`)($template$1)}`],
	"__tests__/template.marko_2*shell": "__tests__/template.marko_2*shell __tests__/template.marko_2_handlerB#0:11/setup!__tests__/template.marko_2; ;<button class=section>section</button>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let log = [];
	let which = true;
	const handlerA = _resume_scoped((x) => {
		log = [...log, `a ${x}`];
	}, "__tests__/template.marko_0/handlerA", $scope0_id);
	const handlerB = _resume_scoped((x) => {
		log = [...log, `b ${x}`];
	}, "__tests__/template.marko_0/handlerB", $scope0_id);
	let [fromConst] = _action($scope0_id, "__tests__/template.marko_0_$pattern#13/action");
	const $pickedFn = which ? handlerA : handlerB;
	let [picked] = _action($scope0_id, "__tests__/template.marko_0_$pattern2#16/action");
	_if(() => {
		if (true) {
			const $scope2_id = _scope_id();
			let [fromParentSection] = _action($scope2_id, "__tests__/template.marko_2_$pattern3#1/action");
			_html(`<button class=section>section</button>${_el_mark($scope2_id, "#button/0")}`);
			_script($scope2_id, "__tests__/template.marko_2");
			_scope($scope2_id, {
				fromParentSection,
				_: _scope_with_id($scope0_id)
			}, "__tests__/template.marko", "7:2", { fromParentSection: "8:12" });
			return 0;
		}
	}, $scope0_id, "#text/0", 1, 0, 1, 0, 0, ["__tests__/template.marko_2*shell"], 0, 0);
	let show = false;
	_if(() => {
		if (show) {
			const $scope1_id = _scope_id();
			let [created] = _action($scope1_id, "__tests__/template.marko_1_$pattern4#1/action");
			_html(`<button class=created>created</button>${_el_mark($scope1_id, "#button/0")}`);
			_script($scope1_id, "__tests__/template.marko_1");
			_scope($scope1_id, { created }, "__tests__/template.marko", "12:2", { created: "13:12" });
			return 0;
		}
	}, $scope0_id, "#text/1", 1, 1, 0, 0, 1);
	_html(`<button class=show>show</button>${_el_mark($scope0_id, "#button/2")}`);
	_set_scope_reason(2);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/3", 0);
	child_default({ onDo: handlerA });
	_patch_child_end();
	_html(`<p>${_text_mark($scope0_id, "#text/4", log.join(", "))}</p><button class=const>const</button>${_el_mark($scope0_id, "#button/5")}<button class=picked>picked</button>${_el_mark($scope0_id, "#button/6")}<button class=flip>flip</button>${_el_mark($scope0_id, "#button/7")}`);
	_script($scope0_id, "__tests__/template.marko_0");
	_patch_let($scope0_id, "__tests__/template.marko_0_log#8/fill", log);
	_patch_let($scope0_id, "__tests__/template.marko_0_which#9/fill", which);
	_patch_let($scope0_id, "__tests__/template.marko_0_show#18/fill", show);
	_scope($scope0_id, {
		log,
		which,
		handlerA,
		handlerB,
		fromConst,
		$pickedFn,
		picked,
		"#childScope/3": _existing_scope($childScope)
	}, "__tests__/template.marko", 0, {
		log: "1:6",
		which: "2:6",
		handlerA: "3:8",
		handlerB: "4:8",
		fromConst: "5:10",
		$pickedFn: 0,
		picked: "6:10"
	});
}, 1);
